import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Info, Globe, Shield } from "lucide-react";

export default function AdminSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-settings-title">Settings</h1>
        <p className="text-muted-foreground mt-1">Configure website settings and preferences</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Website Information
            </CardTitle>
            <CardDescription>Basic website settings and metadata</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Company Name</p>
              <p className="text-sm text-muted-foreground">Bravo Contracting & Maintenance Company</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Established</p>
              <p className="text-sm text-muted-foreground">1991</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Location</p>
              <p className="text-sm text-muted-foreground">Riyadh, Saudi Arabia</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5" />
              Statistics
            </CardTitle>
            <CardDescription>Company statistics displayed on the website</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium">Years of Experience</p>
                <p className="text-2xl font-bold">30+</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Employees</p>
                <p className="text-2xl font-bold">2,500+</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Projects Completed</p>
                <p className="text-2xl font-bold">500+</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Client Satisfaction</p>
                <p className="text-2xl font-bold">100%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Admin Access
            </CardTitle>
            <CardDescription>Manage admin credentials</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Default Credentials</p>
              <p className="text-sm text-muted-foreground">Username: admin</p>
              <p className="text-sm text-muted-foreground">Password: admin123</p>
            </div>
            <p className="text-xs text-muted-foreground">
              Note: In a production environment, you should change these credentials.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              System Information
            </CardTitle>
            <CardDescription>Technical details about the admin panel</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Data Storage</p>
              <p className="text-sm text-muted-foreground">In-memory storage (data resets on server restart)</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Languages</p>
              <p className="text-sm text-muted-foreground">English & Arabic (RTL supported)</p>
            </div>
            <p className="text-xs text-muted-foreground">
              For persistent data, connect to a database.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
