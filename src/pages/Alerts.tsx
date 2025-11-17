import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatusBadge from "@/components/StatusBadge";
import alertsData from "@/data/alerts.json";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Search } from "lucide-react";

const Alerts = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");

  const filteredAlerts = alertsData.filter(alert => {
    const matchesSearch = alert.trackId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.reason.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === "all" || alert.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Alert Management</h1>
        <p className="text-muted-foreground">Monitor and manage track alerts</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <CardTitle>All Alerts</CardTitle>
            <div className="flex gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search alerts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="info">Info</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr className="text-left">
                  <th className="pb-3 font-semibold text-sm text-muted-foreground">Alert ID</th>
                  <th className="pb-3 font-semibold text-sm text-muted-foreground">Track</th>
                  <th className="pb-3 font-semibold text-sm text-muted-foreground">Severity</th>
                  <th className="pb-3 font-semibold text-sm text-muted-foreground">Reason</th>
                  <th className="pb-3 font-semibold text-sm text-muted-foreground">Time</th>
                  <th className="pb-3 font-semibold text-sm text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredAlerts.map((alert) => (
                  <tr key={alert.alertId} className="border-b border-border hover:bg-accent transition-colors">
                    <td className="py-4 font-medium">{alert.alertId}</td>
                    <td className="py-4 font-medium">{alert.trackId}</td>
                    <td className="py-4">
                      <StatusBadge status={alert.severity === "critical" ? "critical" : alert.severity === "warning" ? "warning" : "info"}>
                        {alert.severity.toUpperCase()}
                      </StatusBadge>
                    </td>
                    <td className="py-4 max-w-xs text-sm text-muted-foreground">{alert.reason}</td>
                    <td className="py-4 text-sm text-muted-foreground">
                      {new Date(alert.time).toLocaleString()}
                    </td>
                    <td className="py-4">
                      <span className={`text-sm font-medium ${
                        alert.status === "Resolved" ? "text-success" : 
                        alert.status === "Under Review" ? "text-warning" : 
                        "text-critical"
                      }`}>
                        {alert.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredAlerts.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No alerts found matching your criteria
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Alerts;
