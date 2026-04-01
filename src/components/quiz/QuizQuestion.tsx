import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Clock, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Question } from "@/data/questions";

interface QuizQuestionProps {
  question: Question;
  index: number;
  total: number;
  timeRemaining: number;
  selectedAnswer: number | null;
  showFeedback: boolean;
  onSubmit: (answer: number) => void;
  onNext: () => void;
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function QuizQuestion({
  question, index, total, timeRemaining, selectedAnswer, showFeedback, onSubmit, onNext,
}: QuizQuestionProps) {
  const difficultyColor = {
    easy: "bg-primary/20 text-primary",
    medium: "bg-warning/20 text-warning",
    hard: "bg-destructive/20 text-destructive",
  };

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-3xl mx-auto space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-muted-foreground">
            {index + 1} / {total}
          </span>
          <Badge variant="outline" className={cn("text-[10px]", difficultyColor[question.difficulty])}>
            {question.difficulty}
          </Badge>
          <Badge variant="outline" className="text-[10px]">
            {question.topic}
          </Badge>
        </div>
        <div className={cn(
          "flex items-center gap-1.5 font-mono text-sm",
          timeRemaining < 60 ? "text-destructive" : "text-muted-foreground"
        )}>
          <Clock className="h-3.5 w-3.5" />
          {formatTime(timeRemaining)}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      {/* Question */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-lg font-semibold text-foreground leading-relaxed">{question.question}</h3>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, i) => {
          const isSelected = selectedAnswer === i;
          const isCorrect = i === question.correctAnswer;
          let optionClass = "glass hover:border-primary/40 cursor-pointer";
          if (showFeedback) {
            if (isCorrect) optionClass = "border-primary bg-primary/10 glow-primary";
            else if (isSelected && !isCorrect) optionClass = "border-destructive bg-destructive/10";
            else optionClass = "glass opacity-50";
          } else if (isSelected) {
            optionClass = "border-primary bg-primary/10";
          }

          return (
            <motion.button
              key={i}
              whileHover={!showFeedback ? { scale: 1.01 } : {}}
              whileTap={!showFeedback ? { scale: 0.99 } : {}}
              disabled={showFeedback}
              onClick={() => onSubmit(i)}
              className={cn(
                "w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all",
                optionClass
              )}
            >
              <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-xs font-mono font-bold text-foreground">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-sm text-foreground flex-1">{option}</span>
              {showFeedback && isCorrect && <CheckCircle className="h-5 w-5 text-primary" />}
              {showFeedback && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-destructive" />}
            </motion.button>
          );
        })}
      </div>

      {/* Explanation */}
      {showFeedback && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-5 border-primary/20"
        >
          <p className="text-xs font-semibold text-primary mb-1">Explanation</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      {/* Next */}
      {showFeedback && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Button onClick={onNext} className="w-full h-11 glow-primary">
            {index + 1 >= total ? "See Results" : "Next Question"}
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}
