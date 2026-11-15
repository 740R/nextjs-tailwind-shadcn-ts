import { Exercise, AnswerPayload, ValidationResult } from "./types";
import { runPython, codeMatches } from "./pyodide";

// Validate a user's answer against an exercise definition.
// Async because some exercises run the user's Python via Pyodide.
export async function validateExercise(
  exercise: Exercise,
  payload: AnswerPayload
): Promise<ValidationResult> {
  switch (exercise.type) {
    case "multiple-choice":
    case "output-prediction": {
      if (payload.type !== "select") return { correct: false };
      return { correct: payload.selectedIndex === exercise.correctIndex };
    }

    case "fill-blank": {
      if (payload.type !== "text") return { correct: false };
      return { correct: codeMatches(payload.text, exercise.acceptableAnswers) };
    }

    case "type-code": {
      if (payload.type !== "text") return { correct: false };
      if (exercise.expectedOutput !== undefined) {
        const result = await runPython(payload.text);
        const actualOut = result.output.trim();
        const expectedOut = exercise.expectedOutput.trim();
        return {
          correct: !result.error && actualOut === expectedOut && actualOut.length > 0,
        };
      }
      return {
        correct: exercise.acceptablePatterns
          ? codeMatches(payload.text, exercise.acceptablePatterns)
          : false,
      };
    }

    case "translate": {
      if (payload.type !== "text") return { correct: false };
      if (exercise.expectedOutput !== undefined) {
        const result = await runPython(payload.text);
        const actualOut = result.output.trim();
        const expectedOut = exercise.expectedOutput.trim();
        return {
          correct: !result.error && actualOut === expectedOut && actualOut.length > 0,
        };
      }
      return { correct: codeMatches(payload.text, exercise.acceptableAnswers) };
    }

    case "order-lines": {
      if (payload.type !== "order") return { correct: false };
      return {
        correct: payload.originalIndices.every((idx, i) => idx === i),
      };
    }

    case "match-pairs": {
      if (payload.type !== "matched") return { correct: false };
      return { correct: payload.mistakes === 0 };
    }
  }
}
