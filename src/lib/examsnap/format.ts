import { mathToPlain } from "./math";
import { DIFFICULTY_LABELS, type CheatSheet, type Fact, type Flashcard, type QuizQuestion } from "./types";

const LETTERS = ["A", "B", "C", "D", "E", "F"];
export const optionLetter = (index: number): string => LETTERS[index] ?? String(index + 1);

/** Number of quiz questions answered correctly. Unanswered questions score 0. */
export function scoreQuiz(quiz: QuizQuestion[], answers: (number | null)[]): number {
  return quiz.reduce((score, q, i) => score + (answers[i] === q.correctIndex ? 1 : 0), 0);
}

/* Plain text using WhatsApp's own formatting: *bold* and _italic_. Maths becomes readable text. */
const p = mathToPlain;

export function summaryText(summary: string[]): string {
  return ["⏱️ *1-Minute Summary*", ...summary.map((line) => `• ${p(line)}`)].join("\n");
}

export function factsText(facts: Fact[]): string {
  return ["📌 *Key Formulas, Dates & Terms*", ...facts.map((f) => `• *${p(f.label)}:* ${p(f.value)}`)].join("\n");
}

export function flashcardsText(cards: Flashcard[]): string {
  return [
    "🃏 *Flashcards*",
    ...cards.map((c, i) => `${i + 1}. ${p(c.question)}\n   _Answer:_ ${p(c.answer)}`),
  ].join("\n");
}

export function quizText(quiz: QuizQuestion[]): string {
  const questions = quiz.map(
    (q, i) =>
      `${i + 1}. ${p(q.question)}\n${q.options.map((o, j) => `   ${optionLetter(j)}) ${p(o)}`).join("\n")}`,
  );
  const key = quiz.map((q, i) => `${i + 1}-${optionLetter(q.correctIndex)}`).join(", ");
  return ["📝 *Mini Quiz*", ...questions, "", `✅ *Answers:* ${key}`].join("\n");
}

export function formatForWhatsApp(sheet: CheatSheet): string {
  const parts = [
    `📘 *${p(sheet.title)} — Cheat Sheet*\n_Level: ${DIFFICULTY_LABELS[sheet.difficulty]}_`,
    summaryText(sheet.summary),
  ];
  if (sheet.facts.length > 0) parts.push(factsText(sheet.facts));
  parts.push(flashcardsText(sheet.flashcards), quizText(sheet.quiz), "_Made with ExamSnap_");
  return parts.join("\n\n");
}
