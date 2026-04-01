import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, BookOpen, Brain, BarChart3, Shield, Flame, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useXpSystem } from "@/hooks/useXpSystem";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/study", icon: BookOpen, label: "Study" },
  { to: "/quiz", icon: Brain, label: "Quiz" },
  { to: "/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/profile", icon: User, label: "Profile" },
];

export function AppSidebar() {
  const location = useLocation();
  const { profile } = useUserProfile();
  const { xpState } = useXpSystem();
  const initials = profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card/80 backdrop-blur-xl hidden lg:flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 glow-primary">
          <Shield className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="font-mono text-sm font-bold text-foreground tracking-tight">CyberPrep AI</h1>
          <p className="text-[10px] font-mono text-muted-foreground">SY0-701 • CompTIA</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary glow-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      {/* Profile */}
      <div className="mx-3 mb-2 flex items-center gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <Avatar className="h-8 w-8 border border-primary/30">
          <AvatarFallback className="bg-primary/10 text-primary font-mono text-xs font-bold">
            {initials || <User className="h-3.5 w-3.5" />}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="text-xs font-medium text-foreground truncate">{profile.name}</p>
          <p className="text-[10px] text-muted-foreground font-mono">Lvl {xpState.level} • {xpState.title}</p>
        </div>
      </div>

      {/* Streak */}
      <div className="mx-3 mb-4 rounded-lg border border-border bg-secondary/50 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Flame className="h-4 w-4 text-cyber-orange" />
          <span className="text-xs font-semibold text-foreground">3 Day Streak</span>
        </div>
        <p className="text-[11px] text-muted-foreground">Keep going! Study daily to maintain your streak.</p>
      </div>
    </aside>
  );
}
