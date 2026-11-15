"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Loader2 } from "lucide-react";
import { Lesson, Exercise, AnswerPayload } from "@/lib/pylingo/types";
import { validateExercise } from "@/lib/pylingo/validate";
import { useGameStore } from "@/store/gameStore";
import { Mascot } from "./Mascot";
import { Confetti } from "./Confetti";
import { MultipleChoice } from "./exercises/MultipleChoice";
import { FillBlank } from "./exercises/FillBlank";
import { MatchPairs } from "./exercises/MatchPairs";
import { TypeCode } from "./exercises/TypeCode";
import { OutputPrediction } from "./exercises/OutputPrediction";
import { Translate } from "./exercises/Translate";
import { OrderLines } from "./exercises/OrderLines";

interface LessonViewProps {
  lesson: Lesson;
  onExit: () => void;
  onComplete: (mistakes: number) => void;
}

export function LessonView({ lesson, onExit, onComplete }: LessonViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pendingAnswer, setPendingAnswer] = useState<AnswerPayload | null>(null);
  const [result, setResult] = useState<{ correct: boolean } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [checking, setChecking] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const { hearts, loseHeart } = useGameStore();
  const exercise: Exercise = lesson.exercises[currentIdx];
  const isLast = currentIdx === lesson.exercises.length - 1;
  const progress = ((currentIdx + (result ? 1 : 0)) / lesson.exercises.length) * 100;

  const handleAnswerChange = useCallback((payload: AnswerPayload | null) => {
    setPendingAnswer(payload);
  }, []);

  const handleCheck = async () => {
    if (!pendingAnswer || result || checking) return;
    setChecking(true);
    const res = await validateExercise(exercise, pendingAnswer);
    setChecking(false);
    setResult(res);
    if (!res.correct) {
      setMistakes((m) => m + 1);
      loseHeart();
    }
  };

  const handleContinue = () => {
    if (isLast) {
      setShowConfetti(true);
      onComplete(mistakes);
      return;
    }
    setCurrentIdx((i) => i + 1);
    setPendingAnswer(null);
    setResult(null);
  };

  const handleSkip = () => {
    if (result) return;
    if (isLast) {
      onComplete(mistakes);
      return;
    }
    setCurrentIdx((i) => i + 1);
    setPendingAnswer(null);
    setResult(null);
  };

  // Out of hearts
  if (hearts <= 0) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6 text-center">
        <Mascot mood="sad" size={140} message="You're out of hearts!" />
        <p className="mt-6 max-w-xs text-slate-600">
          Practice a previous lesson to earn hearts back, or come back later when your
          hearts have refilled.
        </p>
        <button
          onClick={onExit}
          className="mt-6 rounded-2xl bg-emerald-500 px-6 py-3 font-extrabold uppercase tracking-wide text-white shadow-md transition hover:bg-emerald-600"
        >
          Back to path
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white">
      {showConfetti && <Confetti />}

      {/* Top bar: close, progress, hearts */}
      <div className="flex items-center gap-3 px-4 py-4 sm:px-6">
        <button
          onClick={onExit}
          className="text-slate-400 transition hover:text-slate-700"
          aria-label="Exit lesson"
        >
          <X className="h-6 w-6" />
        </button>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200">
          <motion.div
            className="h-full rounded-full bg-emerald-500"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
        <div className="flex items-center gap-1 font-extrabold text-red-500">
          <Heart className="h-5 w-5" fill="currentColor" />
          <span className="tabular-nums">{hearts}</span>
        </div>
      </div>

      {/* Exercise area */}
      <div className="flex flex-1 flex-col overflow-y-auto px-4 pb-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={exercise.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25 }}
            className="flex flex-1 flex-col py-2"
          >
            <ExerciseRenderer
              exercise={exercise}
              onAnswerChange={handleAnswerChange}
              result={result}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom feedback / action bar */}
      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key="feedback"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`border-t-2 px-4 py-5 sm:px-6 ${
              result.correct
                ? "border-emerald-200 bg-emerald-50"
                : "border-red-200 bg-red-50"
            }`}
          >
            <div className="mx-auto flex max-w-2xl items-center justify-between gap-4">
              <div>
                <div
                  className={`text-lg font-extrabold ${
                    result.correct ? "text-emerald-700" : "text-red-700"
                  }`}
                >
                  {result.correct ? (
                    <>
                      {isLast ? "Lesson complete!" : "Correct!"}{" "}
                      <span className="ml-1">+{Math.round(lesson.xpReward / lesson.exercises.length)} XP</span>
                    </>
                  ) : (
                    "Not quite!"
                  )}
                </div>
                <p
                  className={`mt-0.5 text-sm ${
                    result.correct ? "text-emerald-700/80" : "text-red-700/80"
                  }`}
                >
                  {result.correct
                    ? exercise.explanation
                    : `${exercise.explanation}`}
                </p>
              </div>
              <button
                onClick={handleContinue}
                className={`shrink-0 rounded-2xl px-6 py-3 font-extrabold uppercase tracking-wide text-white shadow-md transition ${
                  result.correct
                    ? "bg-emerald-500 hover:bg-emerald-600"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                {isLast ? "Finish" : "Continue"}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="border-t border-slate-200 bg-white px-4 py-4 sm:px-6"
          >
            <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
              <button
                onClick={handleSkip}
                disabled={checking}
                className="rounded-2xl px-4 py-3 text-sm font-bold uppercase tracking-wide text-slate-400 transition hover:text-slate-600 disabled:opacity-50"
              >
                Skip
              </button>
              <button
                onClick={handleCheck}
                disabled={!pendingAnswer || checking}
                className={`flex items-center gap-2 rounded-2xl px-8 py-3 font-extrabold uppercase tracking-wide text-white shadow-md transition ${
                  pendingAnswer && !checking
                    ? "bg-emerald-500 hover:bg-emerald-600"
                    : "bg-slate-300"
                }`}
              >
                {checking ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Checking...
                  </>
                ) : (
                  "Check"
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ExerciseRenderer({
  exercise,
  onAnswerChange,
  result,
}: {
  exercise: Exercise;
  onAnswerChange: (payload: AnswerPayload | null) => void;
  result: { correct: boolean } | null;
}) {
  switch (exercise.type) {
    case "multiple-choice":
      return (
        <MultipleChoice
          exercise={exercise}
          onAnswerChange={onAnswerChange}
          result={result}
        />
      );
    case "fill-blank":
      return (
        <FillBlank
          exercise={exercise}
          onAnswerChange={onAnswerChange}
          result={result}
        />
      );
    case "match-pairs":
      return (
        <MatchPairs
          exercise={exercise}
          onAnswerChange={onAnswerChange}
          result={result}
        />
      );
    case "type-code":
      return (
        <TypeCode
          exercise={exercise}
          onAnswerChange={onAnswerChange}
          result={result}
        />
      );
    case "output-prediction":
      return (
        <OutputPrediction
          exercise={exercise}
          onAnswerChange={onAnswerChange}
          result={result}
        />
      );
    case "translate":
      return (
        <Translate
          exercise={exercise}
          onAnswerChange={onAnswerChange}
          result={result}
        />
      );
    case "order-lines":
      return (
        <OrderLines
          exercise={exercise}
          onAnswerChange={onAnswerChange}
          result={result}
        />
      );
  }
}
