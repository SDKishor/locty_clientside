import { motion } from "framer-motion";
import { Zap, Star } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import type { XpState } from "@/hooks/useXpSystem";

interface XpLevelCardProps {
  xpState: XpState;
}

export function XpLevelCard({ xpState }: XpLevelCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyber-orange/10">
            <Star className="h-4 w-4 text-cyber-orange" />
          </div>
          <div>
            <p className="text-xs font-mono font-semibold text-foreground">Level {xpState.level}</p>
            <p className="text-[10px] text-muted-foreground">{xpState.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyber-orange/10">
          <Zap className="h-3 w-3 text-cyber-orange" />
          <span className="text-xs font-mono font-bold text-cyber-orange">{xpState.totalXp} XP</span>
        </div>
      </div>
      <div className="space-y-1.5">
        <Progress value={xpState.levelProgress} className="h-2 bg-secondary" />
        <div className="flex justify-between">
          <span className="text-[10px] text-muted-foreground font-mono">
            {xpState.currentLevelXp} / {xpState.xpToNextLevel} XP
          </span>
          <span className="text-[10px] text-muted-foreground">
            {xpState.level < 10 ? `Level ${xpState.level + 1}` : "MAX"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
