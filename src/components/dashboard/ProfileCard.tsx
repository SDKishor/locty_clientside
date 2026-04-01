import { useState } from "react";
import { motion } from "framer-motion";
import { User, Edit2, Check, X } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { UserProfile } from "@/hooks/useUserProfile";
import type { XpState } from "@/hooks/useXpSystem";

interface ProfileCardProps {
  profile: UserProfile;
  xpState: XpState;
  onUpdate: (updates: Partial<UserProfile>) => void;
}

export function ProfileCard({ profile, xpState, onUpdate }: ProfileCardProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);

  const save = () => {
    onUpdate({ name: name.trim() || "Cyber Cadet" });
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
    month: "short",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl p-5 flex items-center gap-4"
    >
      <Avatar className="h-14 w-14 border-2 border-primary/30">
        <AvatarFallback className="bg-primary/10 text-primary font-mono font-bold text-lg">
          {initials || <User className="h-6 w-6" />}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        {editing ? (
          <div className="flex items-center gap-2">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-8 text-sm"
              autoFocus
              onKeyDown={(e) => e.key === "Enter" && save()}
            />
            <Button size="icon" variant="ghost" className="h-7 w-7 shrink-0" onClick={save}>
              <Check className="h-3.5 w-3.5 text-primary" />
            </Button>
            <Button size="icon" variant="ghost" className="h-7 w-7 shrink-0" onClick={cancel}>
              <X className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-foreground truncate">{profile.name}</h2>
            <Button size="icon" variant="ghost" className="h-6 w-6 shrink-0" onClick={() => setEditing(true)}>
              <Edit2 className="h-3 w-3 text-muted-foreground" />
            </Button>
          </div>
        )}
        <p className="text-[11px] text-muted-foreground font-mono">
          Lvl {xpState.level} • {xpState.title}
        </p>
        <p className="text-[10px] text-muted-foreground">Joined {joinDate}</p>
      </div>
    </motion.div>
  );
}
