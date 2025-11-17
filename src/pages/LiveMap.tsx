import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatusBadge from "@/components/StatusBadge";
import tracksData from "@/data/tracks.json";
import { useState } from "react";
import { MapPin } from "lucide-react";

const LiveMap = () => {
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);

  const getTrackColor = (condition: string) => {
    switch (condition) {
      case "good": return "hsl(var(--success))";
      case "warning": return "hsl(var(--warning))";
      case "critical": return "hsl(var(--critical))";
      default: return "hsl(var(--muted))";
    }
  };

  const selectedTrackData = tracksData.find(t => t.trackId === selectedTrack);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Live Track Map</h1>
        <p className="text-muted-foreground">Interactive visualization of track segments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Track Network Visualization</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-accent/30 rounded-lg p-8 min-h-[500px] relative">
              <svg width="100%" height="500" viewBox="0 0 800 500">
                {/* Main railway line */}
                <defs>
                  <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                    <path d="M0,0 L0,6 L9,3 z" fill="hsl(var(--muted-foreground))" />
                  </marker>
                </defs>

                {/* Track segments */}
                <g>
                  {/* TR-101: Chennai - Tambaram */}
                  <line 
                    x1="50" y1="100" x2="250" y2="100" 
                    stroke={getTrackColor(tracksData[0].condition)} 
                    strokeWidth="12" 
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedTrack("TR-101")}
                  />
                  <text x="150" y="85" textAnchor="middle" className="text-xs fill-foreground font-medium">TR-101</text>
                  
                  {/* TR-102: Tambaram - Chengalpattu */}
                  <line 
                    x1="250" y1="100" x2="450" y2="150" 
                    stroke={getTrackColor(tracksData[1].condition)} 
                    strokeWidth="12"
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedTrack("TR-102")}
                  />
                  <text x="350" y="115" textAnchor="middle" className="text-xs fill-foreground font-medium">TR-102</text>
                  
                  {/* TR-103: Chengalpattu - Melmaruvathur */}
                  <line 
                    x1="450" y1="150" x2="600" y2="180" 
                    stroke={getTrackColor(tracksData[2].condition)} 
                    strokeWidth="12"
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedTrack("TR-103")}
                  />
                  <text x="525" y="155" textAnchor="middle" className="text-xs fill-foreground font-medium">TR-103</text>
                  
                  {/* TR-104: Melmaruvathur - Villupuram */}
                  <line 
                    x1="600" y1="180" x2="750" y2="180" 
                    stroke={getTrackColor(tracksData[3].condition)} 
                    strokeWidth="12"
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedTrack("TR-104")}
                  />
                  <text x="675" y="165" textAnchor="middle" className="text-xs fill-foreground font-medium">TR-104</text>
                  
                  {/* TR-105: Branch line */}
                  <line 
                    x1="600" y1="180" x2="650" y2="280" 
                    stroke={getTrackColor(tracksData[4].condition)} 
                    strokeWidth="12"
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedTrack("TR-105")}
                  />
                  <text x="615" y="240" textAnchor="middle" className="text-xs fill-foreground font-medium">TR-105</text>
                  
                  {/* TR-106: Chennai - Avadi */}
                  <line 
                    x1="50" y1="100" x2="150" y2="50" 
                    stroke={getTrackColor(tracksData[5].condition)} 
                    strokeWidth="12"
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setSelectedTrack("TR-106")}
                  />
                  <text x="100" y="65" textAnchor="middle" className="text-xs fill-foreground font-medium">TR-106</text>
                </g>

                {/* Station markers */}
                <circle cx="50" cy="100" r="8" fill="hsl(var(--primary))" />
                <text x="50" y="130" textAnchor="middle" className="text-xs fill-foreground font-medium">Chennai</text>
              </svg>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Track Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedTrackData ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Track ID</p>
                    <p className="text-lg font-bold">{selectedTrackData.trackId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">{selectedTrackData.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Status</p>
                    <StatusBadge status={selectedTrackData.condition as "good" | "warning" | "critical"}>
                      {selectedTrackData.condition.toUpperCase()}
                    </StatusBadge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Ultrasonic Reading</p>
                    <p className="text-2xl font-bold">{selectedTrackData.ultrasonicValue.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Last Updated</p>
                    <p className="text-sm">{new Date(selectedTrackData.lastUpdated).toLocaleString()}</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <MapPin className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Click on a track segment to view details</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Legend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-3 rounded" style={{ backgroundColor: getTrackColor("good") }}></div>
                <span className="text-sm">Good Condition</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-3 rounded" style={{ backgroundColor: getTrackColor("warning") }}></div>
                <span className="text-sm">Warning Level</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-3 rounded" style={{ backgroundColor: getTrackColor("critical") }}></div>
                <span className="text-sm">Critical - Action Required</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LiveMap;
