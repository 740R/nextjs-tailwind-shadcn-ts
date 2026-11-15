"use client";

import { motion } from "framer-motion";

type Mood = "happy" | "sad" | "cheer" | "idle" | "thinking";

interface MascotProps {
  mood?: Mood;
  size?: number;
  message?: string;
}

// A friendly cartoon snake "Pip" rendered as SVG.
export function Mascot({ mood = "idle", size = 120, message }: MascotProps) {
  const eyeY = mood === "sad" ? 50 : 48;
  const mouthPath =
    mood === "happy" || mood === "cheer"
      ? "M 70 64 Q 80 74 90 64"
      : mood === "sad"
      ? "M 70 72 Q 80 64 90 72"
      : "M 70 68 Q 80 72 90 68";

  const bobAnimation =
    mood === "cheer"
      ? { y: [0, -10, 0], rotate: [0, -3, 3, 0] }
      : mood === "happy"
      ? { y: [0, -4, 0] }
      : mood === "sad"
      ? { rotate: [0, 2, 0] }
      : { y: [0, -2, 0] };

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 160 160"
        animate={bobAnimation}
        transition={{ duration: mood === "cheer" ? 0.6 : 2.4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        {/* Tail */}
        <path
          d="M 20 130 Q 10 110 30 100 Q 50 95 45 115 Q 40 130 20 130 Z"
          fill="#58cc02"
          stroke="#3a8a00"
          strokeWidth="2"
        />
        {/* Body */}
        <path
          d="M 30 110 Q 30 80 60 78 Q 95 76 100 100 Q 105 130 80 130 Q 50 130 30 110 Z"
          fill="#58cc02"
          stroke="#3a8a00"
          strokeWidth="2"
        />
        {/* Belly highlight */}
        <path
          d="M 40 110 Q 50 90 70 92 Q 90 96 88 112 Q 80 120 60 118 Q 45 116 40 110 Z"
          fill="#7ee600"
          opacity="0.6"
        />
        {/* Head */}
        <circle cx="100" cy="70" r="34" fill="#58cc02" stroke="#3a8a00" strokeWidth="2" />
        {/* Head highlight */}
        <ellipse cx="92" cy="58" rx="12" ry="8" fill="#7ee600" opacity="0.55" />
        {/* Eye whites */}
        <circle cx="80" cy={eyeY} r="9" fill="white" stroke="#3a8a00" strokeWidth="1.5" />
        <circle cx="104" cy={eyeY} r="9" fill="white" stroke="#3a8a00" strokeWidth="1.5" />
        {/* Pupils */}
        <motion.circle
          cx={mood === "thinking" ? 84 : 82}
          cy={eyeY + (mood === "sad" ? 2 : 0)}
          r="4.5"
          fill="#1a1a1a"
          animate={mood === "cheer" ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.4, repeat: Infinity }}
        />
        <motion.circle
          cx={mood === "thinking" ? 108 : 106}
          cy={eyeY + (mood === "sad" ? 2 : 0)}
          r="4.5"
          fill="#1a1a1a"
          animate={mood === "cheer" ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.4, repeat: Infinity }}
        />
        {/* Eye shine */}
        <circle cx="80.5" cy={eyeY - 1.5} r="1.5" fill="white" />
        <circle cx="104.5" cy={eyeY - 1.5} r="1.5" fill="white" />
        {/* Mouth */}
        <path d={mouthPath} fill="none" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" />
        {/* Cheeks (only when happy/cheer) */}
        {(mood === "happy" || mood === "cheer") && (
          <>
            <circle cx="72" cy="74" r="4" fill="#ff9bb0" opacity="0.7" />
            <circle cx="116" cy="74" r="4" fill="#ff9bb0" opacity="0.7" />
          </>
        )}
        {/* Tongue (cheer only) */}
        {mood === "cheer" && (
          <path d="M 80 70 L 78 64 L 82 64 Z" fill="#ff4b4b" />
        )}
      </motion.svg>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-[260px] rounded-2xl bg-white px-4 py-2 text-center text-sm font-semibold text-slate-700 shadow-md ring-1 ring-slate-200"
        >
          {message}
        </motion.div>
      )}
    </div>
  );
}
