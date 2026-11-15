"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getAllLessons } from "@/lib/pylingo/curriculum";

interface GameState {
  // Stats
  xp: number;
  gems: number;
  hearts: number;
  maxHearts: number;

  // Streak
  streak: number;
  lastActiveDate: string | null; // YYYY-MM-DD

  // Progress
  completedLessonIds: string[];
  // Per-lesson best mistake count (lower is better)
  lessonBestMistakes: Record<string, number>;

  // Achievements
  unlockedAchievementIds: string[];

  // Settings
  dailyGoalXp: number;

  // Actions
  completeLesson: (lessonId: string, mistakes: number, xpEarned: number) => void;
  loseHeart: () => void;
  refillHearts: () => void;
  spendGems: (amount: number) => boolean;
  addGems: (amount: number) => void;
  resetProgress: () => void;
  setDailyGoal: (xp: number) => void;
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

// Update streak based on the last active date
function computeStreak(currentStreak: number, lastActive: string | null): { streak: number; lastActive: string } {
  const today = todayStr();
  if (lastActive === today) {
    return { streak: currentStreak, lastActive };
  }
  if (lastActive === yesterdayStr()) {
    return { streak: currentStreak + 1, lastActive: today };
  }
  // Missed a day (or first ever) — start fresh
  return { streak: 1, lastActive: today };
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first-lesson", title: "First Steps", description: "Complete your first lesson", icon: "🎯" },
  { id: "streak-3", title: "On a Roll", description: "Reach a 3-day streak", icon: "🔥" },
  { id: "streak-7", title: "Week Warrior", description: "Reach a 7-day streak", icon: "🏆" },
  { id: "xp-100", title: "Century Club", description: "Earn 100 total XP", icon: "💯" },
  { id: "xp-500", title: "Python Pro", description: "Earn 500 total XP", icon: "⭐" },
  { id: "perfect-lesson", title: "Flawless", description: "Complete a lesson with 0 mistakes", icon: "💎" },
  { id: "all-unit-1", title: "Basics Master", description: "Complete all Unit 1 lessons", icon: "🎓" },
];

export function checkAchievements(state: GameState): string[] {
  const newly: string[] = [];
  const has = (id: string) => state.unlockedAchievementIds.includes(id);

  if (state.completedLessonIds.length >= 1 && !has("first-lesson")) newly.push("first-lesson");
  if (state.streak >= 3 && !has("streak-3")) newly.push("streak-3");
  if (state.streak >= 7 && !has("streak-7")) newly.push("streak-7");
  if (state.xp >= 100 && !has("xp-100")) newly.push("xp-100");
  if (state.xp >= 500 && !has("xp-500")) newly.push("xp-500");

  // perfect-lesson handled in completeLesson
  const unit1Lessons = getAllLessons().filter((l) => l.unitId === "u1").map((l) => l.id);
  if (unit1Lessons.every((id) => state.completedLessonIds.includes(id)) && !has("all-unit-1")) {
    newly.push("all-unit-1");
  }
  return newly;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      xp: 0,
      gems: 50,
      hearts: 5,
      maxHearts: 5,
      streak: 0,
      lastActiveDate: null,
      completedLessonIds: [],
      lessonBestMistakes: {},
      unlockedAchievementIds: [],
      dailyGoalXp: 20,

      completeLesson: (lessonId, mistakes, xpEarned) => {
        const state = get();
        const alreadyCompleted = state.completedLessonIds.includes(lessonId);
        const { streak, lastActive } = computeStreak(state.streak, state.lastActiveDate);

        const newCompleted = alreadyCompleted
          ? state.completedLessonIds
          : [...state.completedLessonIds, lessonId];

        const prevBest = state.lessonBestMistakes[lessonId];
        const lessonBestMistakes = {
          ...state.lessonBestMistakes,
          [lessonId]: prevBest === undefined ? mistakes : Math.min(prevBest, mistakes),
        };

        // Only award XP/gems once per lesson (replays still protect hearts but no double rewards)
        const newXp = alreadyCompleted ? state.xp : state.xp + xpEarned;
        const newGems = alreadyCompleted ? state.gems : state.gems + 5;

        let newState: GameState = {
          ...state,
          xp: newXp,
          gems: newGems,
          streak,
          lastActiveDate: lastActive,
          completedLessonIds: newCompleted,
          lessonBestMistakes,
        };

        // Check achievements
        const newly = checkAchievements(newState);
        if (mistakes === 0 && !state.unlockedAchievementIds.includes("perfect-lesson")) {
          newly.push("perfect-lesson");
        }
        if (newly.length > 0) {
          newState.unlockedAchievementIds = [...state.unlockedAchievementIds, ...newly];
        }

        set(newState);
      },

      loseHeart: () => {
        const state = get();
        const next = Math.max(0, state.hearts - 1);
        set({ hearts: next });
      },

      refillHearts: () => set((s) => ({ hearts: s.maxHearts })),

      spendGems: (amount) => {
        const state = get();
        if (state.gems < amount) return false;
        set({ gems: state.gems - amount });
        return true;
      },

      addGems: (amount) => set((s) => ({ gems: s.gems + amount })),

      resetProgress: () =>
        set({
          xp: 0,
          gems: 50,
          hearts: 5,
          maxHearts: 5,
          streak: 0,
          lastActiveDate: null,
          completedLessonIds: [],
          lessonBestMistakes: {},
          unlockedAchievementIds: [],
          dailyGoalXp: 20,
        }),

      setDailyGoal: (xp) => set({ dailyGoalXp: xp }),
    }),
    {
      name: "pylingo-save",
      version: 1,
    }
  )
);
