import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  variant?: "default" | "success" | "warning" | "critical";
}

const StatCard = ({ title, value, icon: Icon, trend, variant = "default" }: StatCardProps) => {
  const variantStyles = {
    default: "border-border",
    success: "border-success border-l-4",
    warning: "border-warning border-l-4",
    critical: "border-critical border-l-4",
  };

  return (
    <Card className={cn("hover:shadow-lg transition-shadow", variantStyles[variant])}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm text-muted-foreground font-medium mb-2">{title}</p>
            <p className="text-3xl font-bold text-foreground">{value}</p>
            {trend && (
              <p className="text-xs text-muted-foreground mt-2">{trend}</p>
            )}
          </div>
          <div className={cn(
            "p-3 rounded-lg",
            variant === "success" && "bg-success/10",
            variant === "warning" && "bg-warning/10",
            variant === "critical" && "bg-critical/10",
            variant === "default" && "bg-primary/10"
          )}>
            <Icon className={cn(
              "w-6 h-6",
              variant === "success" && "text-success",
              variant === "warning" && "text-warning",
              variant === "critical" && "text-critical",
              variant === "default" && "text-primary"
            )} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;
