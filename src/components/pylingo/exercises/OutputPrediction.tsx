"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { OutputPredictionExercise, AnswerPayload } from "@/lib/pylingo/types";
import { ExerciseShell, CodeBlock } from "./shared";

interface Props {
  exercise: OutputPredictionExercise;
  onAnswerChange: (payload: AnswerPayload | null) => void;
  result: { correct: boolean } | null;
}

export function OutputPrediction({ exercise, onAnswerChange, result }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const locked = result !== null;

  return (
    <ExerciseShell prompt={exercise.prompt}>
      <CodeBlock code={exercise.code} className="mb-4" />
      <div className="grid gap-3">
        {exercise.options.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect = i === exercise.correctIndex;
          const showCorrect = locked && isCorrect;
          const showWrong = locked && isSelected && !isCorrect;

          return (
            <motion.button
              key={i}
              disabled={locked}
              whileTap={locked ? {} : { scale: 0.97 }}
              onClick={() => {
                setSelected(i);
                onAnswerChange({ type: "select", selectedIndex: i });
              }}
              className={`rounded-2xl border-2 px-4 py-3 text-left font-mono text-sm font-bold transition ${
                showCorrect
                  ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                  : showWrong
                  ? "border-red-400 bg-red-50 text-red-700"
                  : isSelected
                  ? "border-cyan-400 bg-cyan-50 text-cyan-700"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              {opt}
            </motion.button>
          );
        })}
      </div>
    </ExerciseShell>
  );
}
