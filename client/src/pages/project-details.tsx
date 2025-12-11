import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Project } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, MapPin, Users, Briefcase, Building2 } from "lucide-react";

export default function ProjectDetails() {
  const [, params] = useRoute("/projects/:id");
  const { language, isRTL } = useLanguage();
  
  const { data: project, isLoading, error } = useQuery<Project>({
    queryKey: ["/api/projects", params?.id],
    queryFn: async () => {
      const res = await fetch(`/api/projects/${params!.id}`);
      if (!res.ok) throw new Error("Failed to fetch project");
      return res.json();
    },
    enabled: !!params?.id,
  });

  const title = language === "ar" ? project?.titleAr : project?.titleEn;
  const client = language === "ar" ? project?.clientAr : project?.clientEn;
  const category = language === "ar" ? project?.categoryAr : project?.categoryEn;
  const location = language === "ar" ? project?.locationAr : project?.locationEn;
  const description = language === "ar" ? project?.descriptionAr : project?.descriptionEn;

  return (
    <div className={`min-h-screen bg-background ${isRTL ? 'rtl' : 'ltr'}`}>
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <Link href="/projects">
            <Button variant="ghost" className="mb-8 gap-2" data-testid="button-back-projects">
              <ArrowLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
              {language === "ar" ? "العودة للمشاريع" : "Back to Projects"}
            </Button>
          </Link>

          {isLoading ? (
            <div className="space-y-6">
              <Skeleton className="h-[400px] w-full rounded-lg" />
              <Skeleton className="h-10 w-2/3" />
              <Skeleton className="h-6 w-1/2" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-24 rounded-lg" />
                ))}
              </div>
            </div>
          ) : error || !project ? (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                {language === "ar" ? "المشروع غير موجود" : "Project Not Found"}
              </h2>
              <p className="text-muted-foreground mb-8">
                {language === "ar" ? "عذراً، لم نتمكن من العثور على هذا المشروع" : "Sorry, we couldn't find this project"}
              </p>
              <Link href="/projects">
                <Button>{language === "ar" ? "عرض جميع المشاريع" : "View All Projects"}</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="relative aspect-video rounded-xl overflow-hidden">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={title || "Project"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <Building2 className="w-16 h-16 text-muted-foreground" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <Badge className="mb-3" data-testid="badge-project-type">
                    {project.type === "government" 
                      ? (language === "ar" ? "حكومي" : "Government")
                      : (language === "ar" ? "خاص" : "Private")
                    }
                  </Badge>
                  <h1 className="text-3xl md:text-4xl font-bold text-white" data-testid="text-project-title">
                    {title}
                  </h1>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="bg-card/50 backdrop-blur">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Building2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {language === "ar" ? "العميل" : "Client"}
                      </p>
                      <p className="font-medium text-sm" data-testid="text-project-client">{client}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card/50 backdrop-blur">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Briefcase className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {language === "ar" ? "التصنيف" : "Category"}
                      </p>
                      <p className="font-medium text-sm" data-testid="text-project-category">{category}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card/50 backdrop-blur">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {language === "ar" ? "الموقع" : "Location"}
                      </p>
                      <p className="font-medium text-sm" data-testid="text-project-location">{location}</p>
                    </div>
                  </CardContent>
                </Card>

                {project.workers && (
                  <Card className="bg-card/50 backdrop-blur">
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className="p-2 rounded-full bg-primary/10">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          {language === "ar" ? "العمالة" : "Workers"}
                        </p>
                        <p className="font-medium text-sm" data-testid="text-project-workers">{project.workers.toLocaleString()}</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {project.contractValue && (
                <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground mb-1">
                      {language === "ar" ? "قيمة العقد" : "Contract Value"}
                    </p>
                    <p className="text-3xl font-bold text-primary" data-testid="text-project-value">
                      {project.contractValue} {language === "ar" ? "ريال" : "SAR"}
                    </p>
                  </CardContent>
                </Card>
              )}

              {description && (
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <h2 className="text-xl font-semibold mb-4">
                    {language === "ar" ? "تفاصيل المشروع" : "Project Details"}
                  </h2>
                  <p className="text-muted-foreground" data-testid="text-project-description">
                    {description}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
