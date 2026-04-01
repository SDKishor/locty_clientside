import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  subtitle?: string;
  colorClass?: string;
}

export function StatCard({ icon: Icon, label, value, subtitle, colorClass = "text-primary" }: StatCardProps) {
  return (
    <div className="glass rounded-xl p-5 hover:border-primary/30 transition-all duration-300 group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
          <p className={cn("text-2xl font-bold mt-1 font-mono", colorClass)}>{value}</p>
          {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
        </div>
        <div className={cn("p-2 rounded-lg bg-secondary/50", colorClass)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
