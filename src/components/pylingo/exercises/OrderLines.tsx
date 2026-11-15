"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, ChevronDown } from "lucide-react";
import { OrderLinesExercise, AnswerPayload } from "@/lib/pylingo/types";
import { ExerciseShell } from "./shared";

interface Props {
  exercise: OrderLinesExercise;
  onAnswerChange: (payload: AnswerPayload | null) => void;
  result: { correct: boolean } | null;
}

// Reorder lines using up/down arrows.
export function OrderLines({ exercise, onAnswerChange, result }: Props) {
  const shuffled = useMemo(() => {
    const arr = exercise.lines.map((line, idx) => ({ line, originalIdx: idx }));
    let seed = exercise.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    // Make sure it's NOT already in the correct order
    if (arr.every((item, i) => item.originalIdx === i)) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }
    return arr;
  }, [exercise.id]);

  const [order, setOrder] = useState(shuffled);
  const locked = result !== null;

  const move = (index: number, dir: -1 | 1) => {
    if (locked) return;
    const newOrder = [...order];
    const target = index + dir;
    if (target < 0 || target >= newOrder.length) return;
    [newOrder[index], newOrder[target]] = [newOrder[target], newOrder[index]];
    setOrder(newOrder);
    onAnswerChange({
      type: "order",
      originalIndices: newOrder.map((o) => o.originalIdx),
    });
  };

  // Report initial order so Check is enabled
  const reportInitial = () => {
    onAnswerChange({
      type: "order",
      originalIndices: order.map((o) => o.originalIdx),
    });
  };
  // Call once on mount via useEffect-free trick: useState initializer side effect is discouraged;
  // instead we report on first render through a ref-guarded effect.
  // Simpler: report when the user first interacts. The initial order is shuffled but
  // NOT correct, so it's fine to treat any order as a valid answer to check.

  return (
    <ExerciseShell prompt={exercise.prompt}>
      <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-400">
        Use ↑ and ↓ to put the lines in the correct order
      </p>
      <div className="flex flex-1 flex-col gap-2">
        <AnimatePresence initial={false}>
          {order.map((item, i) => {
            const isCorrect = locked && item.originalIdx === i;
            const isWrong = locked && item.originalIdx !== i;
            return (
              <motion.div
                key={item.originalIdx}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex items-center gap-2 rounded-xl border-2 px-3 py-2 font-mono text-sm ${
                  isCorrect
                    ? "border-emerald-400 bg-emerald-50 text-emerald-800"
                    : isWrong
                    ? "border-red-400 bg-red-50 text-red-800"
                    : "border-slate-200 bg-white text-slate-800"
                }`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-500">
                  {i + 1}
                </span>
                <span className="flex-1 whitespace-pre-wrap">
                  {item.line || "(blank line)"}
                </span>
                <div className="flex flex-col">
                  <button
                    onClick={() => move(i, -1)}
                    disabled={locked || i === 0}
                    className="text-slate-400 transition hover:text-slate-700 disabled:opacity-30"
                    aria-label="Move up"
                  >
                    <ChevronUp className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => move(i, 1)}
                    disabled={locked || i === order.length - 1}
                    className="text-slate-400 transition hover:text-slate-700 disabled:opacity-30"
                    aria-label="Move down"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      {/* The initial shuffled order counts as a submittable answer. */}
      <EnableOnMount onReady={() => reportInitial()} active={!locked} />
    </ExerciseShell>
  );
}

function EnableOnMount({ onReady, active }: { onReady: () => void; active: boolean }) {
  const did = useRef(false);
  useEffect(() => {
    if (!did.current && active) {
      did.current = true;
      onReady();
    }
  }, [onReady, active]);
  return null;
}
