import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useXpSystem, XP_REWARDS } from "@/hooks/useXpSystem";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import {
  User, Edit2, Check, X, Star, Zap, Shield, Trophy,
  Calendar, Target, Brain, Clock,
} from "lucide-react";

export default function Profile() {
  const { profile, updateProfile } = useUserProfile();
  const { xpState } = useXpSystem();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);

  const save = () => {
    updateProfile({ name: name.trim() || "Cyber Cadet" });
    setEditing(false);
  };

  const cancel = () => {
    setName(profile.name);
    setEditing(false);
  };

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const joinDate = new Date(profile.joinDate).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const badges = [
    { icon: Shield, label: "Enrolled", desc: "Joined CyberPrep AI", unlocked: true },
    { icon: Brain, label: "First Quiz", desc: "Complete your first quiz", unlocked: xpState.totalXp > 0 },
    { icon: Target, label: "Sharpshooter", desc: "Reach Level 3", unlocked: xpState.level >= 3 },
    { icon: Trophy, label: "Elite", desc: "Reach Level 5", unlocked: xpState.level >= 5 },
    { icon: Star, label: "Guardian", desc: "Reach Level 10", unlocked: xpState.level >= 10 },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 max-w-3xl mx-auto">
        <p className="text-xs font-mono text-primary glow-text">// PROFILE</p>

        {/* Hero card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 sm:p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
            <Avatar className="h-24 w-24 border-2 border-primary/30 shadow-lg">
              <AvatarFallback className="bg-primary/10 text-primary font-mono font-bold text-3xl">
                {initials || <User className="h-10 w-10" />}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center sm:text-left">
              {editing ? (
                <div className="flex items-center gap-2 justify-center sm:justify-start mb-2">
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-9 max-w-[220px] text-sm"
                    autoFocus
                    onKeyDown={(e) => e.key === "Enter" && save()}
                  />
                  <Button size="icon" variant="ghost" className="h-8 w-8" onClick={save}>
                    <Check className="h-4 w-4 text-primary" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-8 w-8" onClick={cancel}>
                    <X className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2 justify-center sm:justify-start mb-1">
                  <h1 className="text-2xl font-bold text-foreground">{profile.name}</h1>
                  <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => setEditing(true)}>
                    <Edit2 className="h-3.5 w-3.5 text-muted-foreground" />
                  </Button>
                </div>
              )}
              <p className="text-sm text-primary font-mono font-semibold">{xpState.title}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1 justify-center sm:justify-start mt-1">
                <Calendar className="h-3 w-3" /> Joined {joinDate}
              </p>
            </div>
          </div>
        </motion.div>

        {/* XP & Level stats */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-5"
        >
          <h2 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4">
            <Star className="h-4 w-4 text-cyber-orange" /> Level & XP
          </h2>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <p className="text-2xl font-bold font-mono text-foreground">{xpState.level}</p>
              <p className="text-[10px] text-muted-foreground">Level</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <p className="text-2xl font-bold font-mono text-cyber-orange">{xpState.totalXp}</p>
              <p className="text-[10px] text-muted-foreground">Total XP</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <p className="text-2xl font-bold font-mono text-primary">{xpState.xpToNextLevel - xpState.currentLevelXp}</p>
              <p className="text-[10px] text-muted-foreground">XP to Next</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] text-muted-foreground font-mono">
              <span>Level {xpState.level}</span>
              <span>{xpState.currentLevelXp} / {xpState.xpToNextLevel} XP</span>
              <span>{xpState.level < 10 ? `Level ${xpState.level + 1}` : "MAX"}</span>
            </div>
            <Progress value={xpState.levelProgress} className="h-2.5 bg-secondary" />
          </div>
        </motion.div>

        {/* XP Rewards Reference */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-xl p-5"
        >
          <h2 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4">
            <Zap className="h-4 w-4 text-cyber-orange" /> XP Rewards
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: "Easy Correct", xp: XP_REWARDS.QUIZ_CORRECT_EASY },
              { label: "Medium Correct", xp: XP_REWARDS.QUIZ_CORRECT_MEDIUM },
              { label: "Hard Correct", xp: XP_REWARDS.QUIZ_CORRECT_HARD },
              { label: "Quiz Complete", xp: XP_REWARDS.QUIZ_COMPLETE },
              { label: "Perfect Score", xp: XP_REWARDS.PERFECT_SCORE_BONUS },
              { label: "Streak Bonus", xp: XP_REWARDS.STREAK_BONUS_PER_DAY },
            ].map((r) => (
              <div key={r.label} className="flex items-center gap-2 p-2.5 rounded-lg bg-secondary/50">
                <span className="text-xs font-mono font-bold text-cyber-orange">+{r.xp}</span>
                <span className="text-[11px] text-muted-foreground">{r.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-5"
        >
          <h2 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4">
            <Trophy className="h-4 w-4 text-primary" /> Badges
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {badges.map((b) => (
              <div
                key={b.label}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                  b.unlocked
                    ? "border-primary/30 bg-primary/5"
                    : "border-border bg-secondary/30 opacity-50"
                }`}
              >
                <b.icon className={`h-5 w-5 shrink-0 ${b.unlocked ? "text-primary" : "text-muted-foreground"}`} />
                <div>
                  <p className="text-xs font-medium text-foreground">{b.label}</p>
                  <p className="text-[10px] text-muted-foreground">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
