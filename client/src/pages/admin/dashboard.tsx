import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAdmin, adminFetch } from "@/contexts/AdminContext";
import { Briefcase, MessageSquare, FolderOpen, Newspaper, TrendingUp, Clock } from "lucide-react";
import type { CareerRequest, ContactRequest, Project, NewsArticle } from "@shared/schema";

export default function AdminDashboard() {
  const { token } = useAdmin();
  const fetcher = adminFetch(token);

  const { data: careers = [] } = useQuery<CareerRequest[]>({
    queryKey: ["/api/admin/careers"],
    queryFn: () => fetcher("/api/admin/careers"),
  });

  const { data: contacts = [] } = useQuery<ContactRequest[]>({
    queryKey: ["/api/admin/contacts"],
    queryFn: () => fetcher("/api/admin/contacts"),
  });

  const { data: projects = [] } = useQuery<Project[]>({
    queryKey: ["/api/admin/projects"],
    queryFn: () => fetcher("/api/admin/projects"),
  });

  const { data: news = [] } = useQuery<NewsArticle[]>({
    queryKey: ["/api/admin/news"],
    queryFn: () => fetcher("/api/admin/news"),
  });

  const newCareers = careers.filter((c) => c.status === "new").length;
  const newContacts = contacts.filter((c) => c.status === "new").length;

  const stats = [
    { label: "Career Requests", value: careers.length, newCount: newCareers, icon: Briefcase, color: "text-blue-500" },
    { label: "Contact Requests", value: contacts.length, newCount: newContacts, icon: MessageSquare, color: "text-green-500" },
    { label: "Projects", value: projects.length, newCount: 0, icon: FolderOpen, color: "text-orange-500" },
    { label: "News Articles", value: news.length, newCount: 0, icon: Newspaper, color: "text-purple-500" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome to the Bravo Admin Panel</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid={`text-${stat.label.toLowerCase().replace(/\s+/g, '-')}-count`}>
                {stat.value}
              </div>
              {stat.newCount > 0 && (
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3" />
                  {stat.newCount} new pending
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Recent Career Applications
            </CardTitle>
          </CardHeader>
          <CardContent>
            {careers.length === 0 ? (
              <p className="text-muted-foreground text-sm">No career applications yet</p>
            ) : (
              <div className="space-y-3">
                {careers.slice(0, 5).map((career) => (
                  <div key={career.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                    <div>
                      <p className="font-medium">{career.fullName}</p>
                      <p className="text-sm text-muted-foreground">{career.position}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      career.status === "new" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
                    }`}>
                      {career.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Recent Contact Messages
            </CardTitle>
          </CardHeader>
          <CardContent>
            {contacts.length === 0 ? (
              <p className="text-muted-foreground text-sm">No contact messages yet</p>
            ) : (
              <div className="space-y-3">
                {contacts.slice(0, 5).map((contact) => (
                  <div key={contact.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                    <div>
                      <p className="font-medium">{contact.fullName}</p>
                      <p className="text-sm text-muted-foreground">{contact.subject}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      contact.status === "new" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
                    }`}>
                      {contact.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
