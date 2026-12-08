import { describe, expect, it } from "vitest";

import { formatForWhatsApp, scoreQuiz } from "@/lib/examsnap/format";
import { generateDemoCheatSheet, validateInput } from "@/lib/examsnap/generate";
import type { Difficulty, GenerateInput } from "@/lib/examsnap/types";

const NOTES = `Cell biology basics
Mitochondria: the powerhouse of the cell, where respiration releases energy.
Nucleus: controls the cell and contains the DNA.
Ribosome: the site of protein synthesis.
Cell membrane: controls what enters and leaves the cell.
Magnification = image size / actual size
The cell theory was proposed in 1839 by Schleiden and Schwann.`;

const inputs: GenerateInput[] = (["school", "college", "quick"] as Difficulty[]).flatMap((difficulty) => [
  { mode: "topic", text: "Photosynthesis", difficulty },
  { mode: "topic", text: "newton's laws", difficulty },
  { mode: "topic", text: "Organic Chemistry", difficulty },
  { mode: "notes", text: NOTES, difficulty },
  { mode: "notes", text: "Just one short line of notes that is long enough.", difficulty },
]);

describe("cheat sheet generation", () => {
  it.each(inputs)("gives 4-5 summary points, 5 flashcards and 5 quiz questions ($mode, $text, $difficulty)", (input) => {
    const sheet = generateDemoCheatSheet(input);
    expect(sheet.summary.length).toBeGreaterThanOrEqual(4);
    expect(sheet.summary.length).toBeLessThanOrEqual(5);
    expect(sheet.flashcards).toHaveLength(5);
    expect(sheet.quiz).toHaveLength(5);
    for (const q of sheet.quiz) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
    }
  });

  it("pulls formulas, dates and terms out of pasted notes", () => {
    const sheet = generateDemoCheatSheet({ mode: "notes", text: NOTES, difficulty: "school" });
    expect(sheet.facts).toContainEqual({ kind: "term", label: "Ribosome", value: "the site of protein synthesis." });
    expect(sheet.facts.some((f) => f.kind === "formula" && f.value.includes("image size / actual size"))).toBe(true);
    expect(sheet.facts.some((f) => f.kind === "date" && f.label === "1839")).toBe(true);
  });

  it("rejects an empty topic and notes that are too short", () => {
    expect(validateInput({ mode: "topic", text: " ", difficulty: "school" })).not.toBeNull();
    expect(validateInput({ mode: "notes", text: "too short", difficulty: "school" })).not.toBeNull();
    expect(validateInput({ mode: "topic", text: "Photosynthesis", difficulty: "school" })).toBeNull();
  });
});

describe("quiz score", () => {
  it("counts only correct answers", () => {
    const { quiz } = generateDemoCheatSheet({ mode: "topic", text: "Photosynthesis", difficulty: "school" });
    const allRight = quiz.map((q) => q.correctIndex);
    expect(scoreQuiz(quiz, allRight)).toBe(5);
    const twoWrong = allRight.map((a, i) => (i < 2 ? (a + 1) % 4 : a));
    expect(scoreQuiz(quiz, twoWrong)).toBe(3);
    expect(scoreQuiz(quiz, [null, null, null, null, null])).toBe(0);
  });
});

describe("Copy All text", () => {
  it("uses WhatsApp bold headings and includes every section and the answer key", () => {
    const sheet = generateDemoCheatSheet({ mode: "topic", text: "Photosynthesis", difficulty: "school" });
    const text = formatForWhatsApp(sheet);
    expect(text).toContain("*1-Minute Summary*");
    expect(text).toContain("*Key Formulas, Dates & Terms*");
    expect(text).toContain("*Flashcards*");
    expect(text).toContain("*Mini Quiz*");
    expect(text).toMatch(/\*Answers:\* 1-[A-D], 2-[A-D], 3-[A-D], 4-[A-D], 5-[A-D]/);
  });
});
