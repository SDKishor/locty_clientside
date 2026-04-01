import { useState } from "react";
import { domains } from "@/data/questions";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Brain, Zap, Clock, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import type { QuizConfig } from "@/hooks/useQuizEngine";

interface QuizSetupProps {
  onStart: (config: Partial<QuizConfig>) => void;
}

export function QuizSetup({ onStart }: QuizSetupProps) {
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>(["easy", "medium", "hard"]);
  const [questionCount, setQuestionCount] = useState(10);
  const [timerMinutes, setTimerMinutes] = useState(15);

  const toggleDomain = (id: string) => {
    setSelectedDomains((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const toggleDifficulty = (d: string) => {
    setSelectedDifficulty((prev) => {
      if (prev.includes(d)) {
        if (prev.length === 1) return prev;
        return prev.filter((x) => x !== d);
      }
      return [...prev, d];
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary/10 glow-primary mb-2">
          <Brain className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Configure Your Quiz</h2>
        <p className="text-muted-foreground text-sm">Customize your practice session</p>
      </div>

      {/* Domains */}
      <div className="glass rounded-xl p-6 space-y-3">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Target className="h-4 w-4 text-primary" /> Select Domains
        </h3>
        <p className="text-xs text-muted-foreground">Leave empty for all domains</p>
        <div className="flex flex-wrap gap-2">
          {domains.map((domain) => (
            <Badge
              key={domain.id}
              variant={selectedDomains.includes(domain.id) ? "default" : "outline"}
              className={cn(
                "cursor-pointer transition-all text-xs py-1.5 px-3",
                selectedDomains.includes(domain.id) && "glow-primary"
              )}
              onClick={() => toggleDomain(domain.id)}
            >
              {domain.name}
            </Badge>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div className="glass rounded-xl p-6 space-y-3">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Zap className="h-4 w-4 text-cyber-orange" /> Difficulty
        </h3>
        <div className="flex gap-2">
          {[
            { key: "easy", label: "Easy", color: "text-primary" },
            { key: "medium", label: "Medium", color: "text-warning" },
            { key: "hard", label: "Hard", color: "text-destructive" },
          ].map((d) => (
            <Badge
              key={d.key}
              variant={selectedDifficulty.includes(d.key) ? "default" : "outline"}
              className="cursor-pointer transition-all text-xs py-1.5 px-4"
              onClick={() => toggleDifficulty(d.key)}
            >
              {d.label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="glass rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-foreground">Questions</span>
          </div>
          <div className="flex gap-2">
            {[5, 10, 15, 20].map((n) => (
              <button
                key={n}
                onClick={() => setQuestionCount(n)}
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-mono transition-all",
                  questionCount === n
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-foreground">Timer (min)</span>
          </div>
          <div className="flex gap-2">
            {[5, 10, 15, 30].map((n) => (
              <button
                key={n}
                onClick={() => setTimerMinutes(n)}
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-mono transition-all",
                  timerMinutes === n
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Button onClick={() => onStart({ domains: selectedDomains, difficulty: selectedDifficulty as any, questionCount, timerMinutes })} className="w-full h-12 text-base font-semibold glow-primary">
        Start Quiz
      </Button>
    </div>
  );
}
