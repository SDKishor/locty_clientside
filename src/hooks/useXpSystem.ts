import { useState, useCallback, useEffect } from "react";

export interface XpState {
  totalXp: number;
  level: number;
  currentLevelXp: number;
  xpToNextLevel: number;
  levelProgress: number; // 0-100
  title: string;
}

const LEVEL_TITLES: Record<number, string> = {
  1: "Script Kiddie",
  2: "Packet Sniffer",
  3: "Log Analyst",
  4: "Firewall Tech",
  5: "SOC Analyst",
  6: "Pen Tester",
  7: "Threat Hunter",
  8: "Security Engineer",
  9: "CISO Apprentice",
  10: "Cyber Guardian",
};

function getXpForLevel(level: number): number {
  // Each level requires progressively more XP: 100, 150, 225, 337, ...
  return Math.floor(100 * Math.pow(1.5, level - 1));
}

function calculateLevel(totalXp: number): { level: number; currentLevelXp: number; xpToNextLevel: number } {
  let level = 1;
  let xpRemaining = totalXp;

  while (true) {
    const needed = getXpForLevel(level);
    if (xpRemaining < needed || level >= 10) {
      return { level, currentLevelXp: xpRemaining, xpToNextLevel: needed };
    }
    xpRemaining -= needed;
    level++;
  }
}

function getTitle(level: number): string {
  return LEVEL_TITLES[Math.min(level, 10)] || "Cyber Guardian";
}

function buildState(totalXp: number): XpState {
  const { level, currentLevelXp, xpToNextLevel } = calculateLevel(totalXp);
  return {
    totalXp,
    level,
    currentLevelXp,
    xpToNextLevel,
    levelProgress: Math.min(100, Math.round((currentLevelXp / xpToNextLevel) * 100)),
    title: getTitle(level),
  };
}

const STORAGE_KEY = "cyberprep-xp";

export function useXpSystem() {
  const [xpState, setXpState] = useState<XpState>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return buildState(stored ? parseInt(stored, 10) || 0 : 0);
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(xpState.totalXp));
  }, [xpState.totalXp]);

  const addXp = useCallback((amount: number): { newXp: number; leveledUp: boolean; prevLevel: number } => {
    let result = { newXp: amount, leveledUp: false, prevLevel: 1 };
    setXpState((prev) => {
      const prevLevel = prev.level;
      const newTotal = prev.totalXp + amount;
      const newState = buildState(newTotal);
      result = { newXp: amount, leveledUp: newState.level > prevLevel, prevLevel };
      return newState;
    });
    return result;
  }, []);

  return { xpState, addXp };
}

// XP reward constants
export const XP_REWARDS = {
  QUIZ_CORRECT_EASY: 10,
  QUIZ_CORRECT_MEDIUM: 20,
  QUIZ_CORRECT_HARD: 35,
  QUIZ_COMPLETE: 25,
  PERFECT_SCORE_BONUS: 50,
  STREAK_BONUS_PER_DAY: 15,
} as const;

export function calculateQuizXp(correct: number, total: number, byDifficulty: Record<string, { correct: number; total: number }>): number {
  let xp = 0;
  // Per-difficulty rewards
  if (byDifficulty.easy) xp += byDifficulty.easy.correct * XP_REWARDS.QUIZ_CORRECT_EASY;
  if (byDifficulty.medium) xp += byDifficulty.medium.correct * XP_REWARDS.QUIZ_CORRECT_MEDIUM;
  if (byDifficulty.hard) xp += byDifficulty.hard.correct * XP_REWARDS.QUIZ_CORRECT_HARD;
  // Completion bonus
  xp += XP_REWARDS.QUIZ_COMPLETE;
  // Perfect score
  if (correct === total && total > 0) xp += XP_REWARDS.PERFECT_SCORE_BONUS;
  return xp;
}
