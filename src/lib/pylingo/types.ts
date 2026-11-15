// Core types for PyLingo — a Duolingo-style Python learning app

export type ExerciseType =
  | "multiple-choice"
  | "fill-blank"
  | "match-pairs"
  | "type-code"
  | "output-prediction"
  | "translate"
  | "order-lines";

export interface MultipleChoiceExercise {
  id: string;
  type: "multiple-choice";
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FillBlankExercise {
  id: string;
  type: "fill-blank";
  prompt: string;
  codeBefore: string;
  codeAfter: string;
  acceptableAnswers: string[];
  explanation: string;
}

export interface MatchPairsExercise {
  id: string;
  type: "match-pairs";
  prompt: string;
  pairs: { left: string; right: string }[];
  explanation: string;
}

export interface TypeCodeExercise {
  id: string;
  type: "type-code";
  prompt: string;
  instruction: string;
  starterCode?: string;
  // If provided, the user's code is run via Pyodide and its stdout must match expectedOutput
  expectedOutput?: string;
  // Fallback: acceptable code patterns (compared after normalization) when not running
  acceptablePatterns?: string[];
  hint: string;
  explanation: string;
}

export interface OutputPredictionExercise {
  id: string;
  type: "output-prediction";
  prompt: string;
  code: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TranslateExercise {
  id: string;
  type: "translate";
  prompt: string;
  instruction: string;
  // Acceptable normalized code answers
  acceptableAnswers: string[];
  // Optional: run user code and compare output
  expectedOutput?: string;
  hint: string;
  explanation: string;
}

export interface OrderLinesExercise {
  id: string;
  type: "order-lines";
  prompt: string;
  // Lines in CORRECT order; component will shuffle them
  lines: string[];
  explanation: string;
}

export type Exercise =
  | MultipleChoiceExercise
  | FillBlankExercise
  | MatchPairsExercise
  | TypeCodeExercise
  | OutputPredictionExercise
  | TranslateExercise
  | OrderLinesExercise;

export interface Lesson {
  id: string;
  title: string;
  unitId: string;
  icon: string; // emoji
  exercises: Exercise[];
  xpReward: number;
}

export interface Unit {
  id: string;
  title: string;
  subtitle: string;
  color: string; // tailwind color name e.g. "green"
  hex: string;
  lessons: Lesson[];
}

// The payload an exercise reports to its parent as the user's current answer.
export type AnswerPayload =
  | { type: "select"; selectedIndex: number } // MC, Output prediction
  | { type: "text"; text: string } // FillBlank, TypeCode, Translate
  | { type: "order"; originalIndices: number[] } // OrderLines
  | { type: "matched"; mistakes: number }; // MatchPairs (auto-completes)

export interface ValidationResult {
  correct: boolean;
}

export type ExerciseResult = "correct" | "incorrect" | "skipped";

export interface LessonSession {
  lessonId: string;
  results: ExerciseResult[];
  mistakes: number;
  xpEarned: number;
}

export type View = "learn" | "profile";
