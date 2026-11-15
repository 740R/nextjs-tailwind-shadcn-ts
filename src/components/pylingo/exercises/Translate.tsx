"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Languages } from "lucide-react";
import { TranslateExercise, AnswerPayload } from "@/lib/pylingo/types";
import { ExerciseShell } from "./shared";

interface Props {
  exercise: TranslateExercise;
  onAnswerChange: (payload: AnswerPayload | null) => void;
  result: { correct: boolean } | null;
}

export function Translate({ exercise, onAnswerChange, result }: Props) {
  const [code, setCode] = useState("");
  const [showHint, setShowHint] = useState(false);
  const locked = result !== null;

  return (
    <ExerciseShell prompt={exercise.prompt}>
      <div className="mb-3 flex items-start gap-2 rounded-xl border-2 border-dashed border-amber-300 bg-amber-50 px-4 py-3">
        <Languages className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
            Translate to Python
          </span>
          <p className="mt-1 text-sm font-semibold text-amber-900">
            {exercise.instruction}
          </p>
        </div>
      </div>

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
        rows={4}
        placeholder="Write Python here..."
        className="w-full resize-none rounded-2xl bg-slate-900 p-4 font-mono text-sm leading-relaxed text-slate-100 outline-none ring-2 ring-cyan-400/40 focus:ring-cyan-400"
      />

      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={() => setShowHint((v) => !v)}
          disabled={locked}
          className="flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-2 text-xs font-bold uppercase tracking-wide text-amber-700 transition hover:bg-amber-200 disabled:opacity-50"
        >
          <Lightbulb className="h-4 w-4" />
          {showHint ? "Hide hint" : "Hint"}
        </button>
        <span className="text-xs font-semibold text-slate-400">
          Press Check to validate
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
