import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdmin, adminFetch } from "@/contexts/AdminContext";
import { queryClient } from "@/lib/queryClient";
import { Trash2, Eye, Mail, Phone, Calendar } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { CareerRequest } from "@shared/schema";

export default function AdminCareers() {
  const { token } = useAdmin();
  const fetcher = adminFetch(token);
  const [selectedCareer, setSelectedCareer] = useState<CareerRequest | null>(null);

  const { data: careers = [], isLoading } = useQuery<CareerRequest[]>({
    queryKey: ["/api/admin/careers"],
    queryFn: () => fetcher("/api/admin/careers"),
  });

  const updateMutation = useMutation({
    mutationFn: (data: { id: string; updates: Partial<CareerRequest> }) =>
      fetcher(`/api/admin/careers/${data.id}`, {
        method: "PATCH",
        body: JSON.stringify(data.updates),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/careers"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      fetcher(`/api/admin/careers/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/careers"] });
    },
  });

  const handleStatusChange = (id: string, status: string) => {
    updateMutation.mutate({ id, updates: { status } });
  };

  const handleNotesChange = (id: string, notes: string) => {
    updateMutation.mutate({ id, updates: { notes } });
  };

  const formatDate = (date: Date | string | null) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-careers-title">Career Requests</h1>
        <p className="text-muted-foreground mt-1">Manage job applications and career inquiries</p>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : careers.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No career requests yet. They will appear here when people apply through the website.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {careers.map((career) => (
            <Card key={career.id} data-testid={`card-career-${career.id}`}>
              <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
                <div>
                  <CardTitle className="text-lg">{career.fullName}</CardTitle>
                  <p className="text-sm text-muted-foreground">{career.position}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={career.status === "new" ? "default" : "secondary"}>
                    {career.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {career.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    {career.phone}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(career.createdAt)}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => setSelectedCareer(career)} data-testid={`button-view-${career.id}`}>
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                  <Select value={career.status || "new"} onValueChange={(v) => handleStatusChange(career.id, v)}>
                    <SelectTrigger className="w-32" data-testid={`select-status-${career.id}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="reviewed">Reviewed</SelectItem>
                      <SelectItem value="contacted">Contacted</SelectItem>
                      <SelectItem value="hired">Hired</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteMutation.mutate(career.id)}
                    data-testid={`button-delete-${career.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={!!selectedCareer} onOpenChange={() => setSelectedCareer(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Career Application Details</DialogTitle>
          </DialogHeader>
          {selectedCareer && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Full Name</Label>
                  <p className="mt-1">{selectedCareer.fullName}</p>
                </div>
                <div>
                  <Label>Position</Label>
                  <p className="mt-1">{selectedCareer.position}</p>
                </div>
                <div>
                  <Label>Email</Label>
                  <p className="mt-1">{selectedCareer.email}</p>
                </div>
                <div>
                  <Label>Phone</Label>
                  <p className="mt-1">{selectedCareer.phone}</p>
                </div>
                <div>
                  <Label>Experience</Label>
                  <p className="mt-1">{selectedCareer.experience || "Not specified"}</p>
                </div>
                <div>
                  <Label>Education</Label>
                  <p className="mt-1">{selectedCareer.education || "Not specified"}</p>
                </div>
              </div>
              {selectedCareer.message && (
                <div>
                  <Label>Message</Label>
                  <p className="mt-1 p-3 bg-muted rounded-md">{selectedCareer.message}</p>
                </div>
              )}
              <div>
                <Label>Admin Notes</Label>
                <Textarea
                  className="mt-1"
                  placeholder="Add notes about this application..."
                  defaultValue={selectedCareer.notes || ""}
                  onBlur={(e) => handleNotesChange(selectedCareer.id, e.target.value)}
                  data-testid="input-notes"
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
