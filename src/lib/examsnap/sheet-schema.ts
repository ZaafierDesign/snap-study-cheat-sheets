import { z } from "zod";

import { repairLatexEscapes } from "./math";
import type { CheatSheet, Difficulty, QuizQuestion } from "./types";

export const SUMMARY_MIN = 4;
export const SUMMARY_MAX = 5;
export const FLASHCARD_COUNT = 5;
export const QUIZ_COUNT = 5;
export const FACTS_MAX = 8;

const text = z.string().trim().min(1);

/** What the AI model is asked to return. Quiz options are shuffled afterwards. */
export const aiSheetSchema = z.object({
  recognised: z.boolean(),
  title: z.string(),
  summary: z.array(text),
  facts: z.array(z.object({ kind: z.enum(["formula", "date", "term", "tip"]), label: text, value: text })),
  flashcards: z.array(z.object({ question: text, answer: text })),
  quiz: z.array(
    z.object({
      question: text,
      correct: text,
      wrong: z.array(text),
      steps: z.array(z.string()),
    }),
  ),
});
export type AiSheet = z.infer<typeof aiSheetSchema>;

/** The same shape as JSON Schema, for the model's structured output. */
const str = { type: "string" } as const;
function obj(properties: Record<string, unknown>) {
  return { type: "object", properties, required: Object.keys(properties), additionalProperties: false };
}
export const AI_SHEET_JSON_SCHEMA = obj({
  recognised: { type: "boolean" },
  title: str,
  summary: { type: "array", items: str },
  facts: {
    type: "array",
    items: obj({ kind: { type: "string", enum: ["formula", "date", "term", "tip"] }, label: str, value: str }),
  },
  flashcards: { type: "array", items: obj({ question: str, answer: str }) },
  quiz: {
    type: "array",
    items: obj({ question: str, correct: str, wrong: { type: "array", items: str }, steps: { type: "array", items: str } }),
  },
});

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const a = out[i] as T;
    out[i] = out[j] as T;
    out[j] = a;
  }
  return out;
}

export type SheetResult = { ok: true; sheet: CheatSheet } | { ok: false; reason: "unrecognised" | "incomplete" };

/**
 * Turns the model's answer into a cheat sheet, enforcing the fixed sizes:
 * 4-5 summary points, exactly 5 flashcards, exactly 5 quiz questions with 4 different options each.
 */
export function buildCheatSheet(raw: unknown, difficulty: Difficulty, random: () => number): SheetResult {
  const repaired: unknown = JSON.parse(JSON.stringify(raw ?? null), (_key, value: unknown) =>
    typeof value === "string" ? repairLatexEscapes(value) : value,
  );
  const parsed = aiSheetSchema.safeParse(repaired);
  if (!parsed.success) return { ok: false, reason: "incomplete" };
  const ai = parsed.data;
  if (!ai.recognised) return { ok: false, reason: "unrecognised" };

  const quiz: QuizQuestion[] = [];
  for (const q of ai.quiz) {
    const wrong = [...new Set(q.wrong)].filter((w) => w !== q.correct).slice(0, 3);
    if (wrong.length < 3) continue;
    const options = shuffle([q.correct, ...wrong], random);
    quiz.push({
      question: q.question,
      options,
      correctIndex: options.indexOf(q.correct),
      steps: q.steps.map((s) => s.trim()).filter((s) => s.length > 0),
    });
  }

  if (
    ai.title.trim().length === 0 ||
    ai.summary.length < SUMMARY_MIN ||
    ai.flashcards.length < FLASHCARD_COUNT ||
    quiz.length < QUIZ_COUNT
  ) {
    return { ok: false, reason: "incomplete" };
  }

  return {
    ok: true,
    sheet: {
      title: ai.title.trim(),
      difficulty,
      summary: ai.summary.slice(0, SUMMARY_MAX),
      facts: ai.facts.slice(0, FACTS_MAX),
      flashcards: ai.flashcards.slice(0, FLASHCARD_COUNT),
      quiz: quiz.slice(0, QUIZ_COUNT),
    },
  };
}
