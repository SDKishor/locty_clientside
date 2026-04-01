import { useState, useCallback, useEffect, useRef } from "react";
import { questions, Question } from "@/data/questions";

export interface QuizConfig {
  domains: string[];
  difficulty: ("easy" | "medium" | "hard")[];
  questionCount: number;
  timerMinutes: number;
  retryMode?: boolean;
}

export interface QuizState {
  questions: Question[];
  currentIndex: number;
  answers: (number | null)[];
  timeRemaining: number;
  isFinished: boolean;
  isStarted: boolean;
  showFeedback: boolean;
  selectedAnswer: number | null;
}

export interface QuizResult {
  totalQuestions: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  accuracy: number;
  byDomain: Record<string, { correct: number; total: number }>;
  byDifficulty: Record<string, { correct: number; total: number }>;
  timeSpent: number;
  questions: Question[];
  answers: (number | null)[];
}

const defaultConfig: QuizConfig = {
  domains: [],
  difficulty: ["easy", "medium", "hard"],
  questionCount: 10,
  timerMinutes: 15,
};

export function useQuizEngine() {
  const [config, setConfig] = useState<QuizConfig>(defaultConfig);
  const [state, setState] = useState<QuizState>({
    questions: [],
    currentIndex: 0,
    answers: [],
    timeRemaining: 0,
    isFinished: false,
    isStarted: false,
    showFeedback: false,
    selectedAnswer: null,
  });
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const selectQuestions = useCallback((cfg: QuizConfig): Question[] => {
    let pool = [...questions];
    if (cfg.domains.length > 0) {
      pool = pool.filter((q) => cfg.domains.includes(q.domain));
    }
    pool = pool.filter((q) => cfg.difficulty.includes(q.difficulty));
    // Shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, cfg.questionCount);
  }, []);

  const startQuiz = useCallback((cfg?: Partial<QuizConfig>) => {
    const finalConfig = { ...defaultConfig, ...cfg };
    setConfig(finalConfig);
    const selected = selectQuestions(finalConfig);
    startTimeRef.current = Date.now();
    setState({
      questions: selected,
      currentIndex: 0,
      answers: new Array(selected.length).fill(null),
      timeRemaining: finalConfig.timerMinutes * 60,
      isFinished: false,
      isStarted: true,
      showFeedback: false,
      selectedAnswer: null,
    });
  }, [selectQuestions]);

  // Timer
  useEffect(() => {
    if (state.isStarted && !state.isFinished && state.timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setState((prev) => {
          if (prev.timeRemaining <= 1) {
            return { ...prev, timeRemaining: 0, isFinished: true };
          }
          return { ...prev, timeRemaining: prev.timeRemaining - 1 };
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.isStarted, state.isFinished]);

  const submitAnswer = useCallback((answerIndex: number) => {
    setState((prev) => {
      const newAnswers = [...prev.answers];
      newAnswers[prev.currentIndex] = answerIndex;
      return { ...prev, answers: newAnswers, selectedAnswer: answerIndex, showFeedback: true };
    });
  }, []);

  const nextQuestion = useCallback(() => {
    setState((prev) => {
      const nextIdx = prev.currentIndex + 1;
      if (nextIdx >= prev.questions.length) {
        return { ...prev, isFinished: true, showFeedback: false, selectedAnswer: null };
      }
      return { ...prev, currentIndex: nextIdx, showFeedback: false, selectedAnswer: null };
    });
  }, []);

  const getResults = useCallback((): QuizResult => {
    const { questions: qs, answers } = state;
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    const byDomain: Record<string, { correct: number; total: number }> = {};
    const byDifficulty: Record<string, { correct: number; total: number }> = {};

    qs.forEach((q, i) => {
      if (!byDomain[q.domain]) byDomain[q.domain] = { correct: 0, total: 0 };
      if (!byDifficulty[q.difficulty]) byDifficulty[q.difficulty] = { correct: 0, total: 0 };
      byDomain[q.domain].total++;
      byDifficulty[q.difficulty].total++;

      if (answers[i] === null) {
        unanswered++;
      } else if (answers[i] === q.correctAnswer) {
        correct++;
        byDomain[q.domain].correct++;
        byDifficulty[q.difficulty].correct++;
      } else {
        incorrect++;
      }
    });

    return {
      totalQuestions: qs.length,
      correct,
      incorrect,
      unanswered,
      accuracy: qs.length > 0 ? Math.round((correct / qs.length) * 100) : 0,
      byDomain,
      byDifficulty,
      timeSpent: Math.round((Date.now() - startTimeRef.current) / 1000),
      questions: qs,
      answers,
    };
  }, [state]);

  const resetQuiz = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setState({
      questions: [],
      currentIndex: 0,
      answers: [],
      timeRemaining: 0,
      isFinished: false,
      isStarted: false,
      showFeedback: false,
      selectedAnswer: null,
    });
  }, []);

  return { state, config, startQuiz, submitAnswer, nextQuestion, getResults, resetQuiz };
}
