import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdmin, adminFetch } from "@/contexts/AdminContext";
import { queryClient } from "@/lib/queryClient";
import { Plus, Trash2, Edit, MapPin, Users, Upload, ImageIcon } from "lucide-react";
import { useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Project, InsertProject } from "@shared/schema";

export default function AdminProjects() {
  const { token } = useAdmin();
  const fetcher = adminFetch(token);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["/api/admin/projects"],
    queryFn: () => fetcher("/api/admin/projects"),
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertProject) =>
      fetcher("/api/admin/projects", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/projects"] });
      setIsFormOpen(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: { id: string; updates: Partial<Project> }) =>
      fetcher(`/api/admin/projects/${data.id}`, {
        method: "PATCH",
        body: JSON.stringify(data.updates),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/projects"] });
      setEditingProject(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      fetcher(`/api/admin/projects/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/projects"] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: InsertProject = {
      titleEn: formData.get("titleEn") as string,
      titleAr: formData.get("titleAr") as string,
      clientEn: formData.get("clientEn") as string,
      clientAr: formData.get("clientAr") as string,
      categoryEn: formData.get("categoryEn") as string,
      categoryAr: formData.get("categoryAr") as string,
      locationEn: formData.get("locationEn") as string,
      locationAr: formData.get("locationAr") as string,
      descriptionEn: formData.get("descriptionEn") as string || undefined,
      descriptionAr: formData.get("descriptionAr") as string || undefined,
      imageUrl: uploadedImageUrl || undefined,
      contractValue: formData.get("contractValue") as string || undefined,
      workers: parseInt(formData.get("workers") as string) || undefined,
      type: formData.get("type") as string || "government",
      status: formData.get("status") as string || "active",
      featured: formData.get("featured") === "true",
    };

    if (editingProject) {
      updateMutation.mutate({ id: editingProject.id, updates: data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const response = await fetch("/api/admin/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      if (!response.ok) throw new Error("Upload failed");
      const data = await response.json();
      setUploadedImageUrl(data.imageUrl);
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const openEditForm = (project: Project) => {
    setEditingProject(project);
    setUploadedImageUrl(project.imageUrl || "");
    setIsFormOpen(true);
  };

  const openNewForm = () => {
    setEditingProject(null);
    setUploadedImageUrl("");
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingProject(null);
    setUploadedImageUrl("");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-projects-title">Projects</h1>
          <p className="text-muted-foreground mt-1">Manage company projects</p>
        </div>
        <Button onClick={openNewForm} data-testid="button-add-project">
          <Plus className="w-4 h-4 mr-2" />
          Add Project
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : projects.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No projects yet. Click "Add Project" to create one.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {projects.map((project) => (
            <Card key={project.id} data-testid={`card-project-${project.id}`}>
              <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
                <div>
                  <CardTitle className="text-lg">{project.titleEn}</CardTitle>
                  <p className="text-sm text-muted-foreground">{project.clientEn}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={project.status === "active" ? "default" : "secondary"}>
                    {project.status}
                  </Badge>
                  {project.featured && <Badge variant="outline">Featured</Badge>}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {project.locationEn}
                  </span>
                  {project.workers && (
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {project.workers} workers
                    </span>
                  )}
                  {project.contractValue && (
                    <span>Value: {project.contractValue} SAR</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => openEditForm(project)} data-testid={`button-edit-${project.id}`}>
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteMutation.mutate(project.id)}
                    data-testid={`button-delete-${project.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={isFormOpen} onOpenChange={closeForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingProject ? "Edit Project" : "Add New Project"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="titleEn">Title (English)</Label>
                <Input id="titleEn" name="titleEn" defaultValue={editingProject?.titleEn} required data-testid="input-title-en" />
              </div>
              <div>
                <Label htmlFor="titleAr">Title (Arabic)</Label>
                <Input id="titleAr" name="titleAr" defaultValue={editingProject?.titleAr} required dir="rtl" data-testid="input-title-ar" />
              </div>
              <div>
                <Label htmlFor="clientEn">Client (English)</Label>
                <Input id="clientEn" name="clientEn" defaultValue={editingProject?.clientEn} required data-testid="input-client-en" />
              </div>
              <div>
                <Label htmlFor="clientAr">Client (Arabic)</Label>
                <Input id="clientAr" name="clientAr" defaultValue={editingProject?.clientAr} required dir="rtl" data-testid="input-client-ar" />
              </div>
              <div>
                <Label htmlFor="categoryEn">Category (English)</Label>
                <Input id="categoryEn" name="categoryEn" defaultValue={editingProject?.categoryEn} required data-testid="input-category-en" />
              </div>
              <div>
                <Label htmlFor="categoryAr">Category (Arabic)</Label>
                <Input id="categoryAr" name="categoryAr" defaultValue={editingProject?.categoryAr} required dir="rtl" data-testid="input-category-ar" />
              </div>
              <div>
                <Label htmlFor="locationEn">Location (English)</Label>
                <Input id="locationEn" name="locationEn" defaultValue={editingProject?.locationEn} required data-testid="input-location-en" />
              </div>
              <div>
                <Label htmlFor="locationAr">Location (Arabic)</Label>
                <Input id="locationAr" name="locationAr" defaultValue={editingProject?.locationAr} required dir="rtl" data-testid="input-location-ar" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="descriptionEn">Description (English)</Label>
                <Textarea id="descriptionEn" name="descriptionEn" defaultValue={editingProject?.descriptionEn || ""} data-testid="input-description-en" />
              </div>
              <div>
                <Label htmlFor="descriptionAr">Description (Arabic)</Label>
                <Textarea id="descriptionAr" name="descriptionAr" defaultValue={editingProject?.descriptionAr || ""} dir="rtl" data-testid="input-description-ar" />
              </div>
            </div>

            <div>
              <Label>Project Image</Label>
              <div className="mt-2 space-y-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                  data-testid="input-image-file"
                />
                <div className="flex items-center gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    data-testid="button-upload-image"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {isUploading ? "Uploading..." : "Upload Image"}
                  </Button>
                  {uploadedImageUrl && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ImageIcon className="w-4 h-4" />
                      <span className="truncate max-w-[200px]">{uploadedImageUrl}</span>
                    </div>
                  )}
                </div>
                {uploadedImageUrl && (
                  <div className="relative w-32 h-24 rounded-md overflow-hidden border">
                    <img src={uploadedImageUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="contractValue">Contract Value (SAR)</Label>
                <Input id="contractValue" name="contractValue" defaultValue={editingProject?.contractValue || ""} data-testid="input-contract-value" />
              </div>
              <div>
                <Label htmlFor="workers">Workers</Label>
                <Input id="workers" name="workers" type="number" defaultValue={editingProject?.workers || ""} data-testid="input-workers" />
              </div>
              <div>
                <Label htmlFor="type">Type</Label>
                <Select name="type" defaultValue={editingProject?.type || "government"}>
                  <SelectTrigger data-testid="select-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="government">Government</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="status">Status</Label>
                <Select name="status" defaultValue={editingProject?.status || "active"}>
                  <SelectTrigger data-testid="select-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="featured">Featured</Label>
                <Select name="featured" defaultValue={editingProject?.featured ? "true" : "false"}>
                  <SelectTrigger data-testid="select-featured">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Yes</SelectItem>
                    <SelectItem value="false">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={closeForm}>Cancel</Button>
              <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending} data-testid="button-submit">
                {createMutation.isPending || updateMutation.isPending ? "Saving..." : "Save Project"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
