import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatusBadge from "@/components/StatusBadge";
import VibrationChart from "@/components/VibrationChart";
import tracksData from "@/data/tracks.json";
import alertsData from "@/data/alerts.json";
import { MapPin, Activity, Radio } from "lucide-react";

const TrackDetails = () => {
  const { trackId } = useParams();
  const track = tracksData.find(t => t.trackId === trackId);
  const trackAlerts = alertsData.filter(a => a.trackId === trackId);

  if (!track) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Track Not Found</h2>
          <p className="text-muted-foreground">The requested track could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">{track.trackId}</h1>
          <p className="text-muted-foreground">{track.location}</p>
        </div>
        <StatusBadge status={track.condition as "good" | "warning" | "critical"}>
          {track.condition.toUpperCase()}
        </StatusBadge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MapPin className="w-5 h-5" />
              Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-2">Coordinates</p>
            <p className="font-mono text-sm">{track.coordinates[0]}, {track.coordinates[1]}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Radio className="w-5 h-5" />
              Ultrasonic Reading
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{track.ultrasonicValue.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground mt-2">
              {track.ultrasonicValue < 0.5 ? "Below threshold" : "Normal range"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Activity className="w-5 h-5" />
              Last Updated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-medium">
              {new Date(track.lastUpdated).toLocaleString()}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              {Math.floor((Date.now() - new Date(track.lastUpdated).getTime()) / 60000)} minutes ago
            </p>
          </CardContent>
        </Card>
      </div>

      <VibrationChart data={track.vibrationData} trackId={track.trackId} />

      <Card>
        <CardHeader>
          <CardTitle>Recent Alerts for {track.trackId}</CardTitle>
        </CardHeader>
        <CardContent>
          {trackAlerts.length > 0 ? (
            <div className="space-y-3">
              {trackAlerts.map((alert) => (
                <div key={alert.alertId} className="flex items-start gap-4 p-4 rounded-lg bg-accent">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <StatusBadge status={alert.severity === "critical" ? "critical" : alert.severity === "warning" ? "warning" : "info"}>
                        {alert.severity.toUpperCase()}
                      </StatusBadge>
                      <span className="text-sm text-muted-foreground">{alert.alertId}</span>
                    </div>
                    <p className="text-sm font-medium mb-1">{alert.reason}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(alert.time).toLocaleString()} • Status: {alert.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No alerts recorded for this track
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TrackDetails;
