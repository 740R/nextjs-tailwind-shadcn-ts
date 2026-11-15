"use client";

import { motion } from "framer-motion";
import { Home, RefreshCw } from "lucide-react";
import { Mascot } from "./Mascot";
import { Confetti } from "./Confetti";

interface LessonCompleteProps {
  mistakes: number;
  xpEarned: number;
  totalExercises: number;
  onHome: () => void;
  onReplay: () => void;
}

export function LessonComplete({
  mistakes,
  xpEarned,
  totalExercises,
  onHome,
  onReplay,
}: LessonCompleteProps) {
  const accuracy = Math.round(((totalExercises - mistakes) / totalExercises) * 100);
  const perfect = mistakes === 0;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6">
      <Confetti count={120} />

      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="flex flex-col items-center"
      >
        <Mascot
          mood="cheer"
          size={160}
          message={perfect ? "Perfect run! You're on fire!" : "Lesson complete!"}
        />

        <motion.h1
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-center text-3xl font-extrabold text-amber-500"
        >
          {xpEarned} XP earned
        </motion.h1>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mt-6 grid w-full max-w-sm grid-cols-3 gap-3"
        >
          <Stat label="Accuracy" value={`${accuracy}%`} tone="cyan" />
          <Stat
            label="Mistakes"
            value={`${mistakes}`}
            tone={mistakes === 0 ? "emerald" : "red"}
          />
          <Stat label="XP" value={`+${xpEarned}`} tone="amber" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-10 flex w-full max-w-sm flex-col gap-3"
      >
        <button
          onClick={onHome}
          className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-4 font-extrabold uppercase tracking-wide text-white shadow-md transition hover:bg-emerald-600"
        >
          <Home className="h-5 w-5" />
          Continue learning
        </button>
        <button
          onClick={onReplay}
          className="flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 px-6 py-3 font-bold uppercase tracking-wide text-slate-500 transition hover:border-slate-300 hover:text-slate-700"
        >
          <RefreshCw className="h-4 w-4" />
          Replay lesson
        </button>
      </motion.div>
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "cyan" | "emerald" | "red" | "amber";
}) {
  const colors = {
    cyan: "border-cyan-200 text-cyan-600",
    emerald: "border-emerald-200 text-emerald-600",
    red: "border-red-200 text-red-600",
    amber: "border-amber-200 text-amber-600",
  };
  return (
    <div className={`rounded-2xl border-2 bg-white px-2 py-3 text-center ${colors[tone]}`}>
      <div className="text-xl font-extrabold">{value}</div>
      <div className="text-[10px] font-bold uppercase tracking-wide opacity-80">
        {label}
      </div>
    </div>
  );
}
