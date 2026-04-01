import { domains } from "@/data/questions";
import { Progress } from "@/components/ui/progress";
import { Shield, Building, Activity, FileCheck, Lock } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Shield, Building, Activity, FileCheck, Lock,
};

export function DomainProgress() {
  // Mock progress data
  const progressData = [
    { ...domains[0], progress: 65 },
    { ...domains[1], progress: 42 },
    { ...domains[2], progress: 78 },
    { ...domains[3], progress: 30 },
    { ...domains[4], progress: 55 },
  ];

  return (
    <div className="glass rounded-xl p-6">
      <h3 className="font-semibold text-foreground mb-4">Domain Progress</h3>
      <div className="space-y-4">
        {progressData.map((domain) => {
          const Icon = iconMap[domain.icon] || Shield;
          return (
            <div key={domain.id} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className={`h-3.5 w-3.5 text-${domain.color}`} />
                  <span className="text-xs font-medium text-foreground truncate max-w-[200px]">{domain.name}</span>
                </div>
                <span className="text-xs font-mono text-muted-foreground">{domain.progress}%</span>
              </div>
              <Progress value={domain.progress} className="h-1.5" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
