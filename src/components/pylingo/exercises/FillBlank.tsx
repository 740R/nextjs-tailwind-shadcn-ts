"use client";

import { useState } from "react";
import { FillBlankExercise, AnswerPayload } from "@/lib/pylingo/types";
import { ExerciseShell } from "./shared";

interface Props {
  exercise: FillBlankExercise;
  onAnswerChange: (payload: AnswerPayload | null) => void;
  result: { correct: boolean } | null;
}

export function FillBlank({ exercise, onAnswerChange, result }: Props) {
  const [value, setValue] = useState("");
  const locked = result !== null;
  const isCorrect = result?.correct ?? false;

  return (
    <ExerciseShell prompt={exercise.prompt}>
      <div className="flex flex-1 items-center">
        <div className="w-full rounded-2xl bg-slate-900 p-5 font-mono text-base leading-relaxed text-slate-100">
          <span className="whitespace-pre-wrap">{exercise.codeBefore}</span>
          <input
            autoFocus
            value={value}
            disabled={locked}
            onChange={(e) => {
              const v = e.target.value;
              setValue(v);
              onAnswerChange(v.trim() ? { type: "text", text: v.trim() } : null);
            }}
            className={`mx-1 inline-block min-w-[140px] rounded-md border-2 bg-white px-2 py-0.5 font-mono text-base outline-none ${
              locked
                ? isCorrect
                  ? "border-emerald-400 text-emerald-700"
                  : "border-red-400 text-red-700"
                : "border-cyan-400 text-slate-900 focus:ring-2 focus:ring-cyan-200"
            }`}
            placeholder="..."
            aria-label="Fill in the blank"
          />
          <span className="whitespace-pre-wrap">{exercise.codeAfter}</span>
        </div>
      </div>
    </ExerciseShell>
  );
}
