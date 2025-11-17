import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "good" | "warning" | "critical" | "info";
  children: React.ReactNode;
}

const StatusBadge = ({ status, children }: StatusBadgeProps) => {
  const variants = {
    good: "bg-success text-success-foreground hover:bg-success/80",
    warning: "bg-warning text-warning-foreground hover:bg-warning/80",
    critical: "bg-critical text-critical-foreground hover:bg-critical/80",
    info: "bg-primary text-primary-foreground hover:bg-primary/80",
  };

  return (
    <Badge className={cn("font-medium", variants[status])}>
      {children}
    </Badge>
  );
};

export default StatusBadge;
