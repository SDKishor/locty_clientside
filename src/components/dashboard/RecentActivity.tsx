import { CheckCircle, XCircle, BookOpen, Brain } from "lucide-react";

const activities = [
  { icon: Brain, text: "Completed quiz: Threats & Vulnerabilities", time: "2h ago", color: "text-primary" },
  { icon: CheckCircle, text: "Scored 85% on Network Security", time: "5h ago", color: "text-primary" },
  { icon: BookOpen, text: "Studied Zero Trust Architecture", time: "1d ago", color: "text-accent" },
  { icon: XCircle, text: "Missed 3 questions on Cryptography", time: "1d ago", color: "text-destructive" },
  { icon: Brain, text: "Completed quiz: General Concepts", time: "2d ago", color: "text-primary" },
];

export function RecentActivity() {
  return (
    <div className="glass rounded-xl p-6">
      <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
      <div className="space-y-3">
        {activities.map((activity, i) => (
          <div key={i} className="flex items-start gap-3 py-2 border-b border-border/50 last:border-0">
            <activity.icon className={`h-4 w-4 mt-0.5 ${activity.color}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground truncate">{activity.text}</p>
              <p className="text-[11px] text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
