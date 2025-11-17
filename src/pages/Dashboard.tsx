import { Train, AlertTriangle, Radio, CheckCircle2 } from "lucide-react";
import StatCard from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatusBadge from "@/components/StatusBadge";
import tracksData from "@/data/tracks.json";
import alertsData from "@/data/alerts.json";
import devicesData from "@/data/devices.json";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const criticalTracks = tracksData.filter(t => t.condition === "critical").length;
  const warningTracks = tracksData.filter(t => t.condition === "warning").length;
  const goodTracks = tracksData.filter(t => t.condition === "good").length;
  const unresolvedAlerts = alertsData.filter(a => a.status === "Unresolved").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Track Monitoring Dashboard</h1>
        <p className="text-muted-foreground">Real-time overview of railway track conditions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Tracks"
          value={tracksData.length}
          icon={Train}
          trend="6 active segments"
          variant="default"
        />
        <StatCard
          title="Critical Alerts"
          value={unresolvedAlerts}
          icon={AlertTriangle}
          trend="Requires immediate attention"
          variant="critical"
        />
        <StatCard
          title="Active Devices"
          value={devicesData.length}
          icon={Radio}
          trend="All reporting"
          variant="success"
        />
        <StatCard
          title="Healthy Tracks"
          value={goodTracks}
          icon={CheckCircle2}
          trend={`${warningTracks} warnings, ${criticalTracks} critical`}
          variant="success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alertsData.slice(0, 5).map((alert) => (
                <div key={alert.alertId} className="flex items-start gap-4 p-3 rounded-lg hover:bg-accent transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={alert.severity === "critical" ? "critical" : alert.severity === "warning" ? "warning" : "info"}>
                        {alert.severity.toUpperCase()}
                      </StatusBadge>
                      <span className="text-sm font-medium text-foreground">{alert.trackId}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{alert.reason}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(alert.time).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Link 
              to="/alerts" 
              className="block mt-4 text-sm text-primary hover:underline font-medium"
            >
              View all alerts →
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Track Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tracksData.map((track) => (
                <Link 
                  key={track.trackId}
                  to={`/track/${track.trackId}`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer"
                >
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{track.trackId}</p>
                    <p className="text-sm text-muted-foreground">{track.location}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Ultrasonic</p>
                      <p className="text-sm font-medium">{track.ultrasonicValue.toFixed(2)}</p>
                    </div>
                    <StatusBadge status={track.condition as "good" | "warning" | "critical"}>
                      {track.condition.toUpperCase()}
                    </StatusBadge>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
