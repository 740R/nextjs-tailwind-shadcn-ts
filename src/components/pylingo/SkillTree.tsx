"use client";

import { motion } from "framer-motion";
import { Lock, Star, Crown } from "lucide-react";
import { units, isLessonUnlocked } from "@/lib/pylingo/curriculum";
import { useGameStore } from "@/store/gameStore";
import { useMemo } from "react";

interface SkillTreeProps {
  onSelectLesson: (lessonId: string) => void;
}

// Render lessons as a winding vertical path, Duolingo-style.
export function SkillTree({ onSelectLesson }: SkillTreeProps) {
  const completed = useGameStore((s) => s.completedLessonIds);
  const allLessons = useMemo(
    () => units.flatMap((u) => u.lessons.map((l) => ({ lesson: l, unit: u }))),
    []
  );

  // Offset pattern for the winding path (S-curve)
  const offsets = [0, 60, 90, 60, 0, -60, -90, -60, 0, 60];

  return (
    <div className="mx-auto max-w-md px-4 pb-32 pt-6">
      {units.map((unit, unitIdx) => (
        <div key={unit.id} className="mb-6">
          {/* Unit banner */}
          <div
            className="mb-8 flex items-center justify-between rounded-2xl px-5 py-4 text-white shadow-md"
            style={{ backgroundColor: unit.hex }}
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-widest opacity-90">
                {unit.title}
              </div>
              <div className="text-lg font-extrabold">{unit.subtitle}</div>
            </div>
            <button
              className="rounded-lg bg-white/20 px-3 py-1.5 text-xs font-bold uppercase tracking-wide backdrop-blur-sm transition hover:bg-white/30"
              aria-label={`Start ${unit.subtitle}`}
            >
              Guide
            </button>
          </div>

          {/* Lesson nodes */}
          <div className="relative flex flex-col items-center">
            {unit.lessons.map((lesson, idx) => {
              const flatIdx = allLessons.findIndex((x) => x.lesson.id === lesson.id);
              const offset = offsets[flatIdx % offsets.length];
              const isCompleted = completed.includes(lesson.id);
              const unlocked = isLessonUnlocked(lesson.id, completed);
              const isCurrent =
                unlocked &&
                !isCompleted &&
                (flatIdx === 0 || completed.includes(allLessons[flatIdx - 1].lesson.id));

              return (
                <div
                  key={lesson.id}
                  className="relative"
                  style={{ transform: `translateX(${offset}px)` }}
                >
                  <SkillNode
                    icon={lesson.icon}
                    color={unit.hex}
                    state={
                      isCompleted ? "completed" : isCurrent ? "current" : unlocked ? "available" : "locked"
                    }
                    label={lesson.title}
                    onClick={() => unlocked && onSelectLesson(lesson.id)}
                  />
                  {/* Dotted connector */}
                  {idx < unit.lessons.length - 1 && (
                    <div className="my-1 h-10 w-1 border-l-4 border-dotted border-slate-300" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* End trophy */}
      <div className="flex flex-col items-center pt-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 ring-4 ring-amber-200">
          <Crown className="h-10 w-10 text-amber-500" fill="currentColor" />
        </div>
        <p className="mt-3 text-center text-sm font-bold text-slate-500">
          {completed.length === 0
            ? "Your Python journey starts now!"
            : completed.length === allLessons.length
            ? "You mastered every lesson! 🎉"
            : `${allLessons.length - completed.length} lessons to go`}
        </p>
      </div>
    </div>
  );
}

type NodeState = "completed" | "current" | "available" | "locked";

function SkillNode({
  icon,
  color,
  state,
  label,
  onClick,
}: {
  icon: string;
  color: string;
  state: NodeState;
  label: string;
  onClick: () => void;
}) {
  const dim = state === "locked";
  const bg = state === "locked" ? "#cfcfcf" : color;
  const ring =
    state === "current" ? "ring-4 ring-white ring-offset-2 ring-offset-amber-300" : "";

  return (
    <div className="flex flex-col items-center">
      <motion.button
        onClick={onClick}
        disabled={state === "locked"}
        whileHover={state !== "locked" ? { scale: 1.05, y: -2 } : {}}
        whileTap={state !== "locked" ? { scale: 0.92 } : {}}
        animate={state === "current" ? { y: [0, -4, 0] } : {}}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className={`relative flex h-20 w-20 items-center justify-center rounded-full text-3xl shadow-lg ${ring}`}
        style={{
          backgroundColor: bg,
          boxShadow:
            state !== "locked"
              ? `0 6px 0 ${shade(color, -25)}`
              : "0 6px 0 #a8a8a8",
        }}
        aria-label={label}
      >
        <span className={dim ? "opacity-40" : ""}>{icon}</span>
        {state === "completed" && (
          <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow ring-2 ring-white">
            <Star className="h-4 w-4 text-amber-500" fill="currentColor" />
          </span>
        )}
        {state === "locked" && (
          <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/20">
            <Lock className="h-6 w-6 text-white" />
          </span>
        )}
        {state === "current" && (
          <motion.span
            className="absolute -top-8 rounded-full bg-white px-2 py-0.5 text-xs font-extrabold text-amber-500 shadow ring-1 ring-amber-200"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
          >
            START
          </motion.span>
        )}
      </motion.button>
      <span className="mt-2 max-w-[120px] text-center text-xs font-bold uppercase tracking-wide text-slate-600">
        {label}
      </span>
    </div>
  );
}

// Simple hex shade helper
function shade(hex: string, percent: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + percent));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00ff) + percent));
  const b = Math.max(0, Math.min(255, (num & 0x0000ff) + percent));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
