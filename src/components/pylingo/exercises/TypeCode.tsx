"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Terminal } from "lucide-react";
import { TypeCodeExercise, AnswerPayload } from "@/lib/pylingo/types";
import { ExerciseShell } from "./shared";

interface Props {
  exercise: TypeCodeExercise;
  onAnswerChange: (payload: AnswerPayload | null) => void;
  result: { correct: boolean } | null;
}

export function TypeCode({ exercise, onAnswerChange, result }: Props) {
  const [code, setCode] = useState(exercise.starterCode ?? "");
  const [showHint, setShowHint] = useState(false);
  const locked = result !== null;

  return (
    <ExerciseShell prompt={exercise.prompt}>
      <p className="mb-3 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-800">
        <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <span>{exercise.instruction}</span>
      </p>

      <div className="relative flex-1">
        <textarea
          autoFocus
          value={code}
          disabled={locked}
          onChange={(e) => {
            const v = e.target.value;
            setCode(v);
            onAnswerChange(v.trim() ? { type: "text", text: v } : null);
          }}
          spellCheck={false}
          className="h-full min-h-[180px] w-full resize-none rounded-2xl bg-slate-900 p-4 font-mono text-sm leading-relaxed text-slate-100 outline-none ring-2 ring-cyan-400/40 focus:ring-cyan-400"
          placeholder="# Write your Python here"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setShowHint((v) => !v)}
          disabled={locked}
          className="flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-2 text-xs font-bold uppercase tracking-wide text-amber-700 transition hover:bg-amber-200 disabled:opacity-50"
        >
          <Lightbulb className="h-4 w-4" />
          {showHint ? "Hide hint" : "Hint"}
        </button>
        <span className="text-xs font-semibold text-slate-400">
          Press Check to run your code
        </span>
      </div>

      {showHint && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-800"
        >
          <strong className="font-bold">Hint:</strong> {exercise.hint}
        </motion.div>
      )}
    </ExerciseShell>
  );
}
