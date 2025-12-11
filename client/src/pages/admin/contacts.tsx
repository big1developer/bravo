import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdmin, adminFetch } from "@/contexts/AdminContext";
import { queryClient } from "@/lib/queryClient";
import { Trash2, Eye, Mail, Phone, Calendar, Building } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { ContactRequest } from "@shared/schema";

export default function AdminContacts() {
  const { token } = useAdmin();
  const fetcher = adminFetch(token);
  const [selectedContact, setSelectedContact] = useState<ContactRequest | null>(null);

  const { data: contacts = [], isLoading } = useQuery<ContactRequest[]>({
    queryKey: ["/api/admin/contacts"],
    queryFn: () => fetcher("/api/admin/contacts"),
  });

  const updateMutation = useMutation({
    mutationFn: (data: { id: string; updates: Partial<ContactRequest> }) =>
      fetcher(`/api/admin/contacts/${data.id}`, {
        method: "PATCH",
        body: JSON.stringify(data.updates),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contacts"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      fetcher(`/api/admin/contacts/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contacts"] });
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
        <h1 className="text-3xl font-bold" data-testid="text-contacts-title">Contact Requests</h1>
        <p className="text-muted-foreground mt-1">Manage messages from the contact form</p>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : contacts.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No contact requests yet. They will appear here when people submit the contact form.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {contacts.map((contact) => (
            <Card key={contact.id} data-testid={`card-contact-${contact.id}`}>
              <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
                <div>
                  <CardTitle className="text-lg">{contact.fullName}</CardTitle>
                  <p className="text-sm text-muted-foreground">{contact.subject}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={contact.status === "new" ? "default" : "secondary"}>
                    {contact.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {contact.email}
                  </span>
                  {contact.phone && (
                    <span className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {contact.phone}
                    </span>
                  )}
                  {contact.company && (
                    <span className="flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      {contact.company}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(contact.createdAt)}
                  </span>
                </div>
                <p className="text-sm mb-4 line-clamp-2">{contact.message}</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => setSelectedContact(contact)} data-testid={`button-view-${contact.id}`}>
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                  <Select value={contact.status || "new"} onValueChange={(v) => handleStatusChange(contact.id, v)}>
                    <SelectTrigger className="w-32" data-testid={`select-status-${contact.id}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="read">Read</SelectItem>
                      <SelectItem value="replied">Replied</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteMutation.mutate(contact.id)}
                    data-testid={`button-delete-${contact.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={!!selectedContact} onOpenChange={() => setSelectedContact(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Contact Message Details</DialogTitle>
          </DialogHeader>
          {selectedContact && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Full Name</Label>
                  <p className="mt-1">{selectedContact.fullName}</p>
                </div>
                <div>
                  <Label>Email</Label>
                  <p className="mt-1">{selectedContact.email}</p>
                </div>
                {selectedContact.phone && (
                  <div>
                    <Label>Phone</Label>
                    <p className="mt-1">{selectedContact.phone}</p>
                  </div>
                )}
                {selectedContact.company && (
                  <div>
                    <Label>Company</Label>
                    <p className="mt-1">{selectedContact.company}</p>
                  </div>
                )}
              </div>
              <div>
                <Label>Subject</Label>
                <p className="mt-1 font-medium">{selectedContact.subject}</p>
              </div>
              <div>
                <Label>Message</Label>
                <p className="mt-1 p-3 bg-muted rounded-md whitespace-pre-wrap">{selectedContact.message}</p>
              </div>
              <div>
                <Label>Admin Notes</Label>
                <Textarea
                  className="mt-1"
                  placeholder="Add notes about this contact..."
                  defaultValue={selectedContact.notes || ""}
                  onBlur={(e) => handleNotesChange(selectedContact.id, e.target.value)}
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
