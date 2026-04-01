import { useState, useEffect, useRef } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { QuizSetup } from "@/components/quiz/QuizSetup";
import { QuizQuestion } from "@/components/quiz/QuizQuestion";
import { QuizResults } from "@/components/quiz/QuizResults";
import { useQuizEngine } from "@/hooks/useQuizEngine";
import { useXpSystem, calculateQuizXp } from "@/hooks/useXpSystem";

export default function Quiz() {
  const quiz = useQuizEngine();
  const { addXp } = useXpSystem();
  const [xpEarned, setXpEarned] = useState<number | undefined>(undefined);
  const xpAwardedRef = useRef(false);

  // Award XP once when quiz finishes
  useEffect(() => {
    if (quiz.state.isFinished && !xpAwardedRef.current) {
      xpAwardedRef.current = true;
      const result = quiz.getResults();
      const xp = calculateQuizXp(result.correct, result.totalQuestions, result.byDifficulty);
      addXp(xp);
      setXpEarned(xp);
    }
    if (!quiz.state.isStarted) {
      xpAwardedRef.current = false;
      setXpEarned(undefined);
    }
  }, [quiz.state.isFinished, quiz.state.isStarted]);

  return (
    <AppLayout>
      <div className="py-4">
        {!quiz.state.isStarted && (
          <QuizSetup onStart={quiz.startQuiz} />
        )}

        {quiz.state.isStarted && !quiz.state.isFinished && (
          <QuizQuestion
            question={quiz.state.questions[quiz.state.currentIndex]}
            index={quiz.state.currentIndex}
            total={quiz.state.questions.length}
            timeRemaining={quiz.state.timeRemaining}
            selectedAnswer={quiz.state.selectedAnswer}
            showFeedback={quiz.state.showFeedback}
            onSubmit={quiz.submitAnswer}
            onNext={quiz.nextQuestion}
          />
        )}

        {quiz.state.isFinished && (
          <QuizResults
            result={quiz.getResults()}
            xpEarned={xpEarned}
            onRetry={() => quiz.startQuiz({ ...quiz.config, retryMode: true })}
            onNewQuiz={quiz.resetQuiz}
          />
        )}
      </div>
    </AppLayout>
  );
}
