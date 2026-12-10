import { describe, expect, it } from "vitest";

import { formatForWhatsApp, scoreQuiz } from "@/lib/examsnap/format";
import { buildCheatSheet, type AiSheet } from "@/lib/examsnap/sheet-schema";
import { mathToPlain, splitMath } from "@/lib/examsnap/math";
import { MAX_NOTES_LENGTH, validateInput } from "@/lib/examsnap/validate";

const question = (n: number) => ({
  question: `Question ${n}?`,
  correct: `Right ${n}`,
  wrong: [`Wrong ${n}a`, `Wrong ${n}b`, `Wrong ${n}c`],
  steps: [`Start ${n}.`, ` `, `So Right ${n}.`],
});

function aiSheet(overrides: Partial<AiSheet> = {}): AiSheet {
  return {
    recognised: true,
    title: "Photosynthesis",
    summary: ["One.", "Two.", "Three.", "Four.", "Five."],
    facts: [{ kind: "formula", label: "Equation", value: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂" }],
    flashcards: [1, 2, 3, 4, 5].map((n) => ({ question: `Card ${n}?`, answer: `Answer ${n}` })),
    quiz: [1, 2, 3, 4, 5].map(question),
    ...overrides,
  };
}

const random = () => 0.42;

function build(overrides: Partial<AiSheet> = {}) {
  return buildCheatSheet(aiSheet(overrides), "school", random);
}

function sheetOf(overrides: Partial<AiSheet> = {}) {
  const result = build(overrides);
  if (!result.ok) throw new Error(`expected a sheet, got ${result.reason}`);
  return result.sheet;
}

describe("cheat sheet sizes", () => {
  it("gives 5 flashcards and 5 quiz questions with 4 options, the marked one being correct", () => {
    const sheet = sheetOf();
    expect(sheet.flashcards).toHaveLength(5);
    expect(sheet.quiz).toHaveLength(5);
    sheet.quiz.forEach((q, i) => {
      expect(q.options).toHaveLength(4);
      expect(q.options[q.correctIndex]).toBe(`Right ${i + 1}`);
    });
  });

  it("trims extra items down to 5 summary points, 5 flashcards and 5 questions", () => {
    const sheet = sheetOf({
      summary: ["1", "2", "3", "4", "5", "6", "7"],
      flashcards: [1, 2, 3, 4, 5, 6].map((n) => ({ question: `Card ${n}?`, answer: `A${n}` })),
      quiz: [1, 2, 3, 4, 5, 6].map(question),
    });
    expect(sheet.summary).toHaveLength(5);
    expect(sheet.flashcards).toHaveLength(5);
    expect(sheet.quiz).toHaveLength(5);
  });

  it("accepts 4 summary points and rejects 3", () => {
    expect(build({ summary: ["1", "2", "3", "4"] }).ok).toBe(true);
    expect(build({ summary: ["1", "2", "3"] })).toEqual({ ok: false, reason: "incomplete" });
  });

  it("rejects a sheet with fewer than 5 flashcards or 5 usable questions", () => {
    expect(build({ flashcards: aiSheet().flashcards.slice(0, 4) })).toEqual({ ok: false, reason: "incomplete" });
    const repeated = { ...question(5), wrong: ["Right 5", "Same", "Same"] };
    expect(build({ quiz: [...[1, 2, 3, 4].map(question), repeated] })).toEqual({ ok: false, reason: "incomplete" });
  });

  it("reports input the model could not treat as a study topic", () => {
    expect(build({ recognised: false, title: "", summary: [], facts: [], flashcards: [], quiz: [] })).toEqual({
      ok: false,
      reason: "unrecognised",
    });
  });
});

describe("quiz explanation", () => {
  it("keeps the non-empty steps in order", () => {
    expect(sheetOf().quiz[0]?.steps).toEqual(["Start 1.", "So Right 1."]);
  });
});

describe("maths text", () => {
  it("splits text into words and maths", () => {
    expect(splitMath("Force is $F = ma$ always")).toEqual([
      { math: false, value: "Force is " },
      { math: true, value: "F = ma" },
      { math: false, value: " always" },
    ]);
  });

  it("turns LaTeX into readable text for copying", () => {
    expect(mathToPlain("$F = \\frac{mv^2}{r}$")).toBe("F = (mv²)/(r)");
    expect(mathToPlain("angle $\\theta$, $\\mathrm{H_2O}$, $x^{-1}$")).toBe("angle θ, H₂O, x⁻¹");
  });

  it("restores LaTeX commands broken by JSON escapes", () => {
    const sheet = sheetOf({ summary: ["$\frac{1}{2}$", "$\theta$", "3", "4"] });
    expect(sheet.summary[0]).toBe("$\\frac{1}{2}$");
    expect(sheet.summary[1]).toBe("$\\theta$");
  });
});

describe("input rules", () => {
  it("rejects an empty topic, short notes and oversized notes", () => {
    expect(validateInput({ mode: "topic", text: " ", difficulty: "school" })).not.toBeNull();
    expect(validateInput({ mode: "notes", text: "too short", difficulty: "school" })).not.toBeNull();
    expect(validateInput({ mode: "notes", text: "a".repeat(MAX_NOTES_LENGTH + 1), difficulty: "school" })).not.toBeNull();
    expect(validateInput({ mode: "topic", text: "Photosynthesis", difficulty: "school" })).toBeNull();
  });
});

describe("quiz score", () => {
  it("counts only correct answers", () => {
    const { quiz } = sheetOf();
    const allRight = quiz.map((q) => q.correctIndex);
    expect(scoreQuiz(quiz, allRight)).toBe(5);
    const twoWrong = allRight.map((a, i) => (i < 2 ? (a + 1) % 4 : a));
    expect(scoreQuiz(quiz, twoWrong)).toBe(3);
    expect(scoreQuiz(quiz, [null, null, null, null, null])).toBe(0);
  });
});

describe("Copy All text", () => {
  it("uses WhatsApp bold headings and includes every section and the answer key", () => {
    const text = formatForWhatsApp(sheetOf());
    expect(text).toContain("*1-Minute Summary*");
    expect(text).toContain("*Key Formulas, Dates & Terms*");
    expect(text).toContain("*Flashcards*");
    expect(text).toContain("*Mini Quiz*");
    expect(text).toMatch(/\*Answers:\* 1-[A-D], 2-[A-D], 3-[A-D], 4-[A-D], 5-[A-D]/);
  });
});
