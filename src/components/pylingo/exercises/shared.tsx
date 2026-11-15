"use client";

import { ReactNode } from "react";

// Shared layout wrapper for every exercise type.
export function ExerciseShell({
  prompt,
  children,
}: {
  prompt: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col">
      <h2 className="mb-5 text-xl font-extrabold leading-snug text-slate-800 sm:text-2xl">
        {prompt}
      </h2>
      <div className="flex flex-1 flex-col">{children}</div>
    </div>
  );
}

// Code block with monospace styling
export function CodeBlock({
  code,
  className = "",
}: {
  code: string;
  className?: string;
}) {
  return (
    <pre
      className={`overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-sm leading-relaxed text-slate-100 ${className}`}
    >
      <code>{code}</code>
    </pre>
  );
}
