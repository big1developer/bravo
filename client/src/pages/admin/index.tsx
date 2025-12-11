import { useEffect } from "react";
import { useLocation, Link, Route, Switch } from "wouter";
import { useAdmin } from "@/contexts/AdminContext";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Briefcase, 
  MessageSquare, 
  FolderOpen, 
  Newspaper, 
  Settings, 
  LogOut,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

import AdminDashboard from "./dashboard";
import AdminCareers from "./careers";
import AdminContacts from "./contacts";
import AdminProjects from "./projects";
import AdminNews from "./news";
import AdminSettings from "./settings";

const navItems = [
  { path: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { path: "/admin/careers", label: "Career Requests", icon: Briefcase },
  { path: "/admin/contacts", label: "Contact Requests", icon: MessageSquare },
  { path: "/admin/projects", label: "Projects", icon: FolderOpen },
  { path: "/admin/news", label: "News", icon: Newspaper },
  { path: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout() {
  const { isAuthenticated, logout, user } = useAdmin();
  const [location, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/admin/login");
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => {
    logout();
    setLocation("/admin/login");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-background border-b p-4 flex items-center justify-between gap-4">
        <Button size="icon" variant="ghost" onClick={() => setSidebarOpen(!sidebarOpen)} data-testid="button-mobile-menu">
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
        <span className="font-semibold">Bravo Admin</span>
        <div className="w-9" />
      </div>

      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-background border-r transform transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b">
            <h1 className="text-xl font-bold">Bravo Admin</h1>
            <p className="text-sm text-muted-foreground mt-1">Welcome, {user?.username}</p>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = location === item.path || (item.path !== "/admin" && location.startsWith(item.path));
              return (
                <Link key={item.path} href={item.path}>
                  <a
                    className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover-elevate"
                    }`}
                    onClick={() => setSidebarOpen(false)}
                    data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </a>
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t">
            <Button variant="ghost" className="w-full justify-start gap-3" onClick={handleLogout} data-testid="button-logout">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <main className="lg:pl-64 pt-16 lg:pt-0">
        <div className="p-6">
          <Switch>
            <Route path="/admin" component={AdminDashboard} />
            <Route path="/admin/careers" component={AdminCareers} />
            <Route path="/admin/contacts" component={AdminContacts} />
            <Route path="/admin/projects" component={AdminProjects} />
            <Route path="/admin/news" component={AdminNews} />
            <Route path="/admin/settings" component={AdminSettings} />
          </Switch>
        </div>
      </main>
    </div>
  );
}
