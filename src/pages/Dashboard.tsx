import { AppLayout } from "@/components/layout/AppLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { DomainProgress } from "@/components/dashboard/DomainProgress";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { XpLevelCard } from "@/components/dashboard/XpLevelCard";
import { ProfileCard } from "@/components/dashboard/ProfileCard";
import { Button } from "@/components/ui/button";
import { Brain, Target, Clock, TrendingUp, Zap, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useXpSystem } from "@/hooks/useXpSystem";
import { useUserProfile } from "@/hooks/useUserProfile";
// import { useEffect, useState } from "react";
// import { jwtDecode } from "jwt-decode";

// interface JwtPayload {
//   role: string;
//   name?: string;
//   id: string;
// }

export default function Dashboard() {
  const navigate = useNavigate();
  const { xpState } = useXpSystem();
  const { profile, updateProfile } = useUserProfile();
  // const [isLoading, setIsLoading] = useState(true);

  // useEffect(() => {
  //   setIsLoading(true);
  //   const token = localStorage.getItem("token");
  //   if (!token) {
  //     //redirect to login
  //     navigate("/login");
  //     return;
  //   }

  //   try {
  //     // const decoded: JwtPayload = jwtDecode(token);
      


  //     // eslint-disable-next-line @typescript-eslint/no-unused-vars
  //   } catch (error) {
  //     //redirect to login
  //     navigate("/login");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // }, [navigate]);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Profile + XP */}
        <div className="grid sm:grid-cols-2 gap-4">
          <ProfileCard profile={profile} xpState={xpState} onUpdate={updateProfile} />
          <XpLevelCard xpState={xpState} />
        </div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 sm:p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <p className="text-xs font-mono text-primary mb-1 glow-text">// WELCOME BACK</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              Ready to <span className="text-primary glow-text">level up</span> your security game?
            </h1>
            <p className="text-sm text-muted-foreground mb-5 max-w-lg">
              Your exam readiness score is at 62%. Focus on Governance and Architecture to improve.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => navigate("/quiz")} className="glow-primary">
                <Brain className="h-4 w-4 mr-2" /> Start Quiz
              </Button>
              <Button variant="outline" onClick={() => navigate("/study")}>
                <BookOpen className="h-4 w-4 mr-2" /> Study Notes
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard icon={Target} label="Accuracy" value="72%" subtitle="Last 7 days" />
          <StatCard icon={Brain} label="Questions" value="148" subtitle="Total answered" colorClass="text-accent" />
          <StatCard icon={Clock} label="Study Time" value="12.5h" subtitle="This week" colorClass="text-cyber-purple" />
          <StatCard icon={TrendingUp} label="Readiness" value="62%" subtitle="Exam score" colorClass="text-cyber-orange" />
        </div>

        {/* Domain Progress + Activity */}
        <div className="grid lg:grid-cols-2 gap-4">
          <DomainProgress />
          <RecentActivity />
        </div>

        {/* Quick Actions */}
        <div className="glass rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            <button
              onClick={() => navigate("/quiz")}
              className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-left"
            >
              <Zap className="h-5 w-5 text-cyber-orange" />
              <div>
                <p className="text-sm font-medium text-foreground">Quick 5</p>
                <p className="text-[11px] text-muted-foreground">5 random questions</p>
              </div>
            </button>
            <button
              onClick={() => navigate("/study")}
              className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-left"
            >
              <BookOpen className="h-5 w-5 text-accent" />
              <div>
                <p className="text-sm font-medium text-foreground">Weak Topics</p>
                <p className="text-[11px] text-muted-foreground">Review missed areas</p>
              </div>
            </button>
            <button
              onClick={() => navigate("/quiz")}
              className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-left"
            >
              <Target className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">Practice PBQ</p>
                <p className="text-[11px] text-muted-foreground">Scenario simulator</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
