import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdmin, adminFetch } from "@/contexts/AdminContext";
import { queryClient } from "@/lib/queryClient";
import { Plus, Trash2, Edit, Calendar, Eye } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { NewsArticle, InsertNewsArticle } from "@shared/schema";

export default function AdminNews() {
  const { token } = useAdmin();
  const fetcher = adminFetch(token);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null);

  const { data: articles = [], isLoading } = useQuery<NewsArticle[]>({
    queryKey: ["/api/admin/news"],
    queryFn: () => fetcher("/api/admin/news"),
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertNewsArticle) =>
      fetcher("/api/admin/news", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/news"] });
      setIsFormOpen(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: { id: string; updates: Partial<NewsArticle> }) =>
      fetcher(`/api/admin/news/${data.id}`, {
        method: "PATCH",
        body: JSON.stringify(data.updates),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/news"] });
      setEditingArticle(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      fetcher(`/api/admin/news/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/news"] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: InsertNewsArticle = {
      titleEn: formData.get("titleEn") as string,
      titleAr: formData.get("titleAr") as string,
      excerptEn: formData.get("excerptEn") as string || undefined,
      excerptAr: formData.get("excerptAr") as string || undefined,
      contentEn: formData.get("contentEn") as string || undefined,
      contentAr: formData.get("contentAr") as string || undefined,
      imageUrl: formData.get("imageUrl") as string || undefined,
      category: formData.get("category") as string || undefined,
      isDraft: formData.get("isDraft") === "true",
      featured: formData.get("featured") === "true",
    };

    if (editingArticle) {
      updateMutation.mutate({ id: editingArticle.id, updates: data });
    } else {
      createMutation.mutate(data);
    }
  };

  const openEditForm = (article: NewsArticle) => {
    setEditingArticle(article);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingArticle(null);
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
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-news-title">News Articles</h1>
          <p className="text-muted-foreground mt-1">Manage company news and updates</p>
        </div>
        <Button onClick={() => setIsFormOpen(true)} data-testid="button-add-news">
          <Plus className="w-4 h-4 mr-2" />
          Add Article
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : articles.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No news articles yet. Click "Add Article" to create one.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {articles.map((article) => (
            <Card key={article.id} data-testid={`card-news-${article.id}`}>
              <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
                <div>
                  <CardTitle className="text-lg">{article.titleEn}</CardTitle>
                  {article.category && (
                    <p className="text-sm text-muted-foreground">{article.category}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={article.isDraft ? "secondary" : "default"}>
                    {article.isDraft ? "Draft" : "Published"}
                  </Badge>
                  {article.featured && <Badge variant="outline">Featured</Badge>}
                </div>
              </CardHeader>
              <CardContent>
                {article.excerptEn && (
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{article.excerptEn}</p>
                )}
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(article.createdAt)}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => openEditForm(article)} data-testid={`button-edit-${article.id}`}>
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant={article.isDraft ? "default" : "secondary"}
                    onClick={() => updateMutation.mutate({ id: article.id, updates: { isDraft: !article.isDraft } })}
                    data-testid={`button-publish-${article.id}`}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    {article.isDraft ? "Publish" : "Unpublish"}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteMutation.mutate(article.id)}
                    data-testid={`button-delete-${article.id}`}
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
            <DialogTitle>{editingArticle ? "Edit Article" : "Add New Article"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="titleEn">Title (English)</Label>
                <Input id="titleEn" name="titleEn" defaultValue={editingArticle?.titleEn} required data-testid="input-title-en" />
              </div>
              <div>
                <Label htmlFor="titleAr">Title (Arabic)</Label>
                <Input id="titleAr" name="titleAr" defaultValue={editingArticle?.titleAr} required dir="rtl" data-testid="input-title-ar" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="excerptEn">Excerpt (English)</Label>
                <Textarea id="excerptEn" name="excerptEn" defaultValue={editingArticle?.excerptEn || ""} placeholder="Brief summary..." data-testid="input-excerpt-en" />
              </div>
              <div>
                <Label htmlFor="excerptAr">Excerpt (Arabic)</Label>
                <Textarea id="excerptAr" name="excerptAr" defaultValue={editingArticle?.excerptAr || ""} dir="rtl" placeholder="ملخص قصير..." data-testid="input-excerpt-ar" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contentEn">Content (English)</Label>
                <Textarea id="contentEn" name="contentEn" defaultValue={editingArticle?.contentEn || ""} rows={6} data-testid="input-content-en" />
              </div>
              <div>
                <Label htmlFor="contentAr">Content (Arabic)</Label>
                <Textarea id="contentAr" name="contentAr" defaultValue={editingArticle?.contentAr || ""} rows={6} dir="rtl" data-testid="input-content-ar" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="imageUrl">Image URL</Label>
                <Input id="imageUrl" name="imageUrl" defaultValue={editingArticle?.imageUrl || ""} placeholder="https://..." data-testid="input-image-url" />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Input id="category" name="category" defaultValue={editingArticle?.category || ""} placeholder="e.g., Company News" data-testid="input-category" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="isDraft">Status</Label>
                <Select name="isDraft" defaultValue={editingArticle?.isDraft !== false ? "true" : "false"}>
                  <SelectTrigger data-testid="select-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Draft</SelectItem>
                    <SelectItem value="false">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="featured">Featured</Label>
                <Select name="featured" defaultValue={editingArticle?.featured ? "true" : "false"}>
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
                {createMutation.isPending || updateMutation.isPending ? "Saving..." : "Save Article"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
