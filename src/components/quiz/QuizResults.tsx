import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Trophy, Target, Clock, RotateCcw, CheckCircle, XCircle, Minus, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { domains } from "@/data/questions";
import type { QuizResult } from "@/hooks/useQuizEngine";

interface QuizResultsProps {
  result: QuizResult;
  xpEarned?: number;
  onRetry: () => void;
  onNewQuiz: () => void;
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s}s`;
}

export function QuizResults({ result, xpEarned, onRetry, onNewQuiz }: QuizResultsProps) {
  const grade = result.accuracy >= 80 ? "A" : result.accuracy >= 70 ? "B" : result.accuracy >= 60 ? "C" : "F";
  const gradeColor = result.accuracy >= 80 ? "text-primary" : result.accuracy >= 70 ? "text-accent" : result.accuracy >= 60 ? "text-warning" : "text-destructive";

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto space-y-6">
      {/* Score */}
      <div className="glass rounded-2xl p-8 text-center">
        <div className={cn("text-6xl font-bold font-mono mb-2", gradeColor)}>{result.accuracy}%</div>
        <div className={cn("text-2xl font-bold mb-1", gradeColor)}>Grade: {grade}</div>
        <p className="text-muted-foreground text-sm">
          {result.accuracy >= 80 ? "Excellent work! You're exam ready." : result.accuracy >= 60 ? "Good progress. Keep studying!" : "Keep practicing. You'll get there!"}
        </p>
        {xpEarned !== undefined && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="inline-flex items-center gap-1.5 mt-3 px-3 py-1.5 rounded-full bg-cyber-orange/10"
          >
            <Zap className="h-4 w-4 text-cyber-orange" />
            <span className="text-sm font-mono font-bold text-cyber-orange">+{xpEarned} XP</span>
          </motion.div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass rounded-xl p-4 text-center">
          <CheckCircle className="h-5 w-5 text-primary mx-auto mb-1" />
          <div className="text-xl font-bold font-mono text-foreground">{result.correct}</div>
          <div className="text-[11px] text-muted-foreground">Correct</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <XCircle className="h-5 w-5 text-destructive mx-auto mb-1" />
          <div className="text-xl font-bold font-mono text-foreground">{result.incorrect}</div>
          <div className="text-[11px] text-muted-foreground">Incorrect</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <Clock className="h-5 w-5 text-accent mx-auto mb-1" />
          <div className="text-xl font-bold font-mono text-foreground">{formatTime(result.timeSpent)}</div>
          <div className="text-[11px] text-muted-foreground">Time</div>
        </div>
      </div>

      {/* Domain breakdown */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Performance by Domain</h3>
        <div className="space-y-3">
          {Object.entries(result.byDomain).map(([domainId, data]) => {
            const domain = domains.find((d) => d.id === domainId);
            const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
            return (
              <div key={domainId} className="flex items-center justify-between">
                <span className="text-xs text-foreground truncate max-w-[200px]">{domain?.name || domainId}</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground w-10 text-right">{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Question review */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Question Review</h3>
        <div className="space-y-2">
          {result.questions.map((q, i) => {
            const answer = result.answers[i];
            const isCorrect = answer === q.correctAnswer;
            const isUnanswered = answer === null;
            return (
              <div key={q.id} className="flex items-start gap-2 py-2 border-b border-border/50 last:border-0">
                {isUnanswered ? (
                  <Minus className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                ) : isCorrect ? (
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
                )}
                <p className="text-xs text-foreground leading-relaxed">{q.question}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onRetry} className="flex-1 h-11">
          <RotateCcw className="h-4 w-4 mr-2" /> Retry Missed
        </Button>
        <Button onClick={onNewQuiz} className="flex-1 h-11 glow-primary">
          New Quiz
        </Button>
      </div>
    </motion.div>
  );
}
