import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import devicesData from "@/data/devices.json";
import tracksData from "@/data/tracks.json";
import { Battery, MapPin, Radio, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const Devices = () => {
  const getBatteryColor = (battery: number) => {
    if (battery > 70) return "text-success";
    if (battery > 30) return "text-warning";
    return "text-critical";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Device Status</h1>
        <p className="text-muted-foreground">Monitor IoT sensors and device health</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {devicesData.map((device) => {
          const track = tracksData.find(t => t.trackId === device.trackId);
          return (
            <Card key={device.deviceId} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{device.deviceId}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{device.trackId}</p>
                  </div>
                  <Badge variant={device.sensorStatus === "working" ? "default" : "destructive"}>
                    {device.sensorStatus}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Battery className={cn("w-5 h-5", getBatteryColor(device.battery))} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-muted-foreground">Battery</span>
                      <span className={cn("text-sm font-bold", getBatteryColor(device.battery))}>
                        {device.battery}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={cn(
                          "h-2 rounded-full transition-all",
                          device.battery > 70 ? "bg-success" : device.battery > 30 ? "bg-warning" : "bg-critical"
                        )}
                        style={{ width: `${device.battery}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Radio className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <span className="text-sm text-muted-foreground">GPS Status</span>
                    <p className="text-sm font-medium capitalize">{device.gps}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <span className="text-sm text-muted-foreground">Location</span>
                    <p className="text-sm font-medium">{track?.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <div className="flex-1">
                    <span className="text-sm text-muted-foreground">Last Sync</span>
                    <p className="text-sm font-medium">
                      {new Date(device.lastSync).toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Devices;
