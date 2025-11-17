import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Bell, Shield, Database } from "lucide-react";

const Settings = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage system preferences and configurations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              User Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">Railway Admin</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">admin@railway.com</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Role</p>
              <p className="font-medium">System Administrator</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Critical Alerts</span>
              <span className="text-sm font-medium text-success">Enabled</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Warning Alerts</span>
              <span className="text-sm font-medium text-success">Enabled</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Daily Reports</span>
              <span className="text-sm font-medium text-success">Enabled</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Two-Factor Authentication</p>
              <p className="font-medium text-success">Active</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Last Login</p>
              <p className="font-medium">{new Date().toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Session Timeout</p>
              <p className="font-medium">30 minutes</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              System Info
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Version</p>
              <p className="font-medium">2.0.1</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Data Refresh Rate</p>
              <p className="font-medium">30 seconds</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">System Status</p>
              <p className="font-medium text-success">Operational</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
