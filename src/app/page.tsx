"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "@/components/pylingo/Header";
import { SkillTree } from "@/components/pylingo/SkillTree";
import { LessonView } from "@/components/pylingo/LessonView";
import { LessonComplete } from "@/components/pylingo/LessonComplete";
import { ProfileView } from "@/components/pylingo/ProfileView";
import { Mascot } from "@/components/pylingo/Mascot";
import { getLessonById } from "@/lib/pylingo/curriculum";
import { useGameStore } from "@/store/gameStore";
import type { View } from "@/lib/pylingo/types";

type Screen =
  | { kind: "path" }
  | { kind: "lesson"; lessonId: string }
  | { kind: "complete"; lessonId: string; mistakes: number; xpEarned: number; totalExercises: number };

export default function Home() {
  const [view, setView] = useState<View>("learn");
  const [screen, setScreen] = useState<Screen>({ kind: "path" });

  const completeLesson = useGameStore((s) => s.completeLesson);

  const startLesson = (lessonId: string) => {
    setScreen({ kind: "lesson", lessonId });
  };

  const handleLessonComplete = (mistakes: number) => {
    if (screen.kind !== "lesson") return;
    const lesson = getLessonById(screen.lessonId);
    if (!lesson) return;
    const xpEarned = lesson.xpReward;
    completeLesson(lesson.id, mistakes, xpEarned);
    // Small delay so confetti in LessonView shows before switching to the completion screen
    setTimeout(() => {
      setScreen({
        kind: "complete",
        lessonId: lesson.id,
        mistakes,
        xpEarned,
        totalExercises: lesson.exercises.length,
      });
    }, 1400);
  };

  // In-lesson full-screen view (no header)
  if (screen.kind === "lesson") {
    const lesson = getLessonById(screen.lessonId);
    if (!lesson) {
      setScreen({ kind: "path" });
      return null;
    }
    return (
      <LessonView
        lesson={lesson}
        onExit={() => setScreen({ kind: "path" })}
        onComplete={handleLessonComplete}
      />
    );
  }

  if (screen.kind === "complete") {
    return (
      <LessonComplete
        mistakes={screen.mistakes}
        xpEarned={screen.xpEarned}
        totalExercises={screen.totalExercises}
        onHome={() => setScreen({ kind: "path" })}
        onReplay={() => setScreen({ kind: "lesson", lessonId: screen.lessonId })}
      />
    );
  }

  // Normal browse view with header
  return (
    <div className="min-h-screen bg-slate-50">
      <Header view={view} onViewChange={setView} />
      <main className="flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {view === "learn" ? (
              <>
                <IntroBanner />
                <SkillTree onSelectLesson={startLesson} />
              </>
            ) : (
              <ProfileView onStartLesson={startLesson} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="mt-auto border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-400">
        PyLingo · A Duolingo-style Python learning prototype · Built with Next.js + Pyodide
      </footer>
    </div>
  );
}

function IntroBanner() {
  const xp = useGameStore((s) => s.xp);
  const streak = useGameStore((s) => s.streak);
  const completed = useGameStore((s) => s.completedLessonIds);

  if (completed.length > 0) return null; // only show for brand-new users

  return (
    <div className="mx-auto max-w-md px-4 pt-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3 rounded-3xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-4 text-white shadow-lg"
      >
        <Mascot mood="happy" size={70} />
        <div className="flex-1">
          <p className="text-sm font-extrabold uppercase tracking-wide text-emerald-100">
            Welcome to PyLingo
          </p>
          <p className="mt-0.5 text-sm font-semibold">
            Learn Python in bite-sized, gamified lessons. Tap the first lesson to begin!
          </p>
        </div>
      </motion.div>
      {xp === 0 && streak === 0 && (
        <p className="mt-2 text-center text-xs font-bold uppercase tracking-wide text-slate-400">
          ↓ Start here ↓
        </p>
      )}
    </div>
  );
}
