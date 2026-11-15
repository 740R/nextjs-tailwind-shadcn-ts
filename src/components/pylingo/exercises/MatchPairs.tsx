"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MatchPairsExercise, AnswerPayload } from "@/lib/pylingo/types";
import { ExerciseShell } from "./shared";

interface Props {
  exercise: MatchPairsExercise;
  onAnswerChange: (payload: AnswerPayload | null) => void;
  result: { correct: boolean } | null;
}

// Tap a left item, then tap its matching right item.
export function MatchPairs({ exercise, onAnswerChange, result }: Props) {
  const lefts = useMemo(() => exercise.pairs.map((p) => p.left), [exercise]);
  const rights = useMemo(() => {
    const arr = exercise.pairs.map((p) => p.right);
    let seed = exercise.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [exercise.id]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedLefts, setMatchedLefts] = useState<Set<string>>(new Set());
  const [matchedRights, setMatchedRights] = useState<Set<string>>(new Set());
  const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const locked = result !== null;

  const handleLeftClick = (left: string) => {
    if (locked || matchedLefts.has(left)) return;
    setSelectedLeft(left);
  };

  const handleRightClick = (right: string) => {
    if (locked || matchedRights.has(right) || !selectedLeft) return;
    const pair = exercise.pairs.find((p) => p.left === selectedLeft);
    if (pair && pair.right === right) {
      const newMatchedLefts = new Set(matchedLefts).add(selectedLeft);
      const newMatchedRights = new Set(matchedRights).add(right);
      setMatchedLefts(newMatchedLefts);
      setMatchedRights(newMatchedRights);
      setSelectedLeft(null);
      if (newMatchedLefts.size === exercise.pairs.length) {
        onAnswerChange({ type: "matched", mistakes });
      }
    } else {
      setWrongPair({ left: selectedLeft, right });
      setMistakes((m) => m + 1);
      setTimeout(() => setWrongPair(null), 600);
      setSelectedLeft(null);
    }
  };

  return (
    <ExerciseShell prompt={exercise.prompt}>
      <div className="grid flex-1 grid-cols-2 gap-3 sm:gap-5">
        <div className="flex flex-col gap-3">
          {lefts.map((left) => {
            const matched = matchedLefts.has(left);
            const selected = selectedLeft === left;
            const wrong = wrongPair?.left === left;
            return (
              <motion.button
                key={left}
                disabled={locked || matched}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleLeftClick(left)}
                className={`rounded-2xl border-2 px-3 py-3 text-left text-sm font-bold transition ${
                  matched
                    ? "border-emerald-300 bg-emerald-50 text-emerald-400 line-through"
                    : wrong
                    ? "border-red-400 bg-red-50 text-red-600"
                    : selected
                    ? "border-cyan-400 bg-cyan-50 text-cyan-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                {left}
              </motion.button>
            );
          })}
        </div>
        <div className="flex flex-col gap-3">
          {rights.map((right) => {
            const matched = matchedRights.has(right);
            const wrong = wrongPair?.right === right;
            return (
              <motion.button
                key={right}
                disabled={locked || matched}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleRightClick(right)}
                className={`rounded-2xl border-2 px-3 py-3 text-left text-sm font-bold transition ${
                  matched
                    ? "border-emerald-300 bg-emerald-50 text-emerald-400 line-through"
                    : wrong
                    ? "border-red-400 bg-red-50 text-red-600"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                {right}
              </motion.button>
            );
          })}
        </div>
      </div>
      <AnimatePresence>
        {selectedLeft && !locked && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-3 text-center text-xs font-bold uppercase tracking-wide text-slate-400"
          >
            Now tap its match →
          </motion.p>
        )}
      </AnimatePresence>
    </ExerciseShell>
  );
}
