import { LIBRARY, STUDY_QUESTIONS, type LibraryQuestion, type LibraryTopic } from "./library";
import type { CheatSheet, Difficulty, Fact, Flashcard, GenerateInput, QuizQuestion } from "./types";

export const MIN_NOTES_LENGTH = 40;
const DEMO_DELAY_MS = 600;

/**
 * ─── CONNECT REAL AI HERE ────────────────────────────────────────────────
 * This is the only function the screens call to get a cheat sheet.
 * Today it returns demo content built in the browser. To use a real AI model,
 * replace the body with a call to a server function (src/lib/*.functions.ts)
 * that sends `input` to the model and returns a `CheatSheet`. The API key
 * belongs in that server function (read from process.env), never in this file.
 * ─────────────────────────────────────────────────────────────────────────
 */
export async function generateCheatSheet(input: GenerateInput): Promise<CheatSheet> {
  await new Promise((resolve) => setTimeout(resolve, DEMO_DELAY_MS));
  return generateDemoCheatSheet(input);
}

/** Returns a message when the input cannot be used, otherwise null. */
export function validateInput(input: GenerateInput): string | null {
  const text = input.text.trim();
  if (input.mode === "topic") {
    return text.length < 2 ? "Type a topic first, like “Photosynthesis”." : null;
  }
  return text.length < MIN_NOTES_LENGTH
    ? "Paste a few more lines of notes so there is enough to work with."
    : null;
}

export function generateDemoCheatSheet(input: GenerateInput): CheatSheet {
  const text = input.text.trim();
  if (input.mode === "notes") return fromNotes(text, input.difficulty);
  const topic = findLibraryTopic(text);
  return topic ? fromLibrary(topic, input.difficulty) : outlineFor(text, input.difficulty);
}

export function findLibraryTopic(text: string): LibraryTopic | undefined {
  const needle = text.toLowerCase();
  return LIBRARY.find((topic) => topic.keywords.some((keyword) => needle.includes(keyword)));
}

/* ── Seeded shuffle so the same input always gives the same sheet ───────── */

function seededRandom(seed: string): () => number {
  let h = 1779033703;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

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

function toQuizQuestion(q: LibraryQuestion, random: () => number): QuizQuestion {
  const options = shuffle([q.correct, ...q.wrong], random);
  return {
    question: q.question,
    options,
    correctIndex: options.indexOf(q.correct),
    explanation: q.explanation,
  };
}

/* ── Built-in example topics ────────────────────────────────────────────── */

function pickFive<T>(pool: T[], difficulty: Difficulty): T[] {
  return difficulty === "college" ? pool.slice(-5) : pool.slice(0, 5);
}

function fromLibrary(topic: LibraryTopic, difficulty: Difficulty): CheatSheet {
  const random = seededRandom(topic.title + difficulty);
  const facts =
    difficulty === "college"
      ? [...topic.facts, ...topic.collegeFacts]
      : difficulty === "quick"
        ? topic.facts.slice(0, 4)
        : topic.facts;
  return {
    title: topic.title,
    difficulty,
    source: "example",
    summary: topic.summary[difficulty],
    facts,
    flashcards: pickFive(topic.flashcards, difficulty),
    quiz: pickFive(topic.quiz, difficulty).map((q) => toQuizQuestion(q, random)),
  };
}

/* ── Placeholder layout for topics the demo has no content for ──────────── */

function titleCase(text: string): string {
  return text.replace(/\s+/g, " ").replace(/\b[a-z]/g, (c) => c.toUpperCase());
}

function outlineFor(rawTopic: string, difficulty: Difficulty): CheatSheet {
  const topic = titleCase(rawTopic);
  const random = seededRandom(topic + difficulty);
  const summary = [
    `Start with a one-sentence definition of ${topic} in your own words.`,
    `List the 3 or 4 main ideas, steps or parts that make up ${topic}.`,
    `Note why ${topic} matters: its cause, purpose or real-life use.`,
    `Link ${topic} to the chapter before and after it in your syllabus.`,
    `Write down the mistake students most often make about ${topic}.`,
  ];
  return {
    title: topic,
    difficulty,
    source: "outline",
    summary: difficulty === "quick" ? summary.slice(0, 4) : summary,
    facts: [
      { kind: "term", label: "Definition", value: `The textbook definition of ${topic}.` },
      { kind: "formula", label: "Key formula or rule", value: `The main formula, law or rule used in ${topic}.` },
      { kind: "date", label: "Key date or name", value: `Who discovered or shaped ${topic}, and when.` },
      { kind: "term", label: "Must-know terms", value: `The 3 to 5 words your examiner expects you to use.` },
    ],
    flashcards: [
      { question: `Define ${topic} in one sentence.`, answer: "Say it aloud, then compare it with your textbook's definition." },
      { question: `What are the main parts or steps of ${topic}?`, answer: "List them from memory, then check your notes for any you missed." },
      { question: `Give one real-life example of ${topic}.`, answer: "Examples you think of yourself are the ones you remember in the exam." },
      { question: `Which formula, date or name is linked to ${topic}?`, answer: "Write it out without looking, then check it." },
      { question: `What is a common mistake about ${topic}?`, answer: "Look at the corrections in your last test or homework." },
    ],
    quiz: STUDY_QUESTIONS.map((q) => toQuizQuestion(q, random)),
  };
}

/* ── Cheat sheet built from the student's own notes ─────────────────────── */

const YEAR = /\b(1[0-9]{3}|20[0-9]{2})\b/;
const FILLER_WORDS = ["process", "energy", "system", "theory", "method", "result"];
const STOP_WORDS = new Set([
  "about", "after", "again", "always", "another", "because", "before", "being", "between", "called",
  "could", "during", "every", "first", "known", "mainly", "never", "often", "other", "should",
  "since", "their", "there", "these", "thing", "things", "those", "through", "under", "until",
  "where", "which", "while", "would",
]);

function splitSentences(text: string): string[] {
  return text
    .split(/\n+|(?<=[.!?])\s+/)
    .map((s) => s.replace(/^\s*(?:[-*•]+|\d+[.)])\s+/, "").trim())
    .filter((s) => s.length > 0);
}

function shortLabel(label: string): boolean {
  return label.length >= 2 && label.length <= 40 && label.split(/\s+/).length <= 5;
}

export function extractFacts(sentences: string[]): Fact[] {
  const facts: Fact[] = [];
  for (const sentence of sentences) {
    const labelled = /^([^:=]{2,40}?)\s*(?::|\s[-–—]\s)\s*(.{3,})$/.exec(sentence);
    const label = labelled?.[1]?.trim();
    const value = labelled?.[2]?.trim();
    if (label && value && shortLabel(label)) {
      const kind = value.includes("=") ? "formula" : YEAR.test(label) ? "date" : "term";
      facts.push({ kind, label, value });
      continue;
    }
    if (sentence.includes("=") && sentence.length <= 80) {
      facts.push({ kind: "formula", label: "Formula", value: sentence });
      continue;
    }
    const year = YEAR.exec(sentence)?.[1];
    if (year) {
      facts.push({ kind: "date", label: year, value: sentence });
      continue;
    }
    const definition = /^(.{2,40}?)\s+(?:is|are|means|refers to)\s+(.{8,})$/.exec(sentence);
    const term = definition?.[1]?.trim();
    const meaning = definition?.[2]?.trim();
    if (term && meaning && shortLabel(term) && /^[A-Z]/.test(term)) {
      facts.push({ kind: "term", label: term, value: capitalise(meaning) });
    }
  }
  return facts.slice(0, 8);
}

function capitalise(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function keywordsOf(sentence: string): string[] {
  const words = sentence.match(/[A-Za-zÀ-ÿ]{5,}/g) ?? [];
  const unique = [...new Set(words)].filter((w) => !STOP_WORDS.has(w.toLowerCase()));
  return unique.sort((a, b) => b.length - a.length);
}

function blankOut(sentence: string, word: string): string {
  return sentence.replace(word, "_____");
}

function factToFlashcard(fact: Fact): Flashcard {
  if (fact.kind === "date") return { question: `What happened in ${fact.label}?`, answer: fact.value };
  if (fact.kind === "formula") {
    const lhs = fact.value.split("=")[0]?.trim() ?? "";
    return fact.label === "Formula"
      ? { question: `Complete the formula: ${lhs} = ?`, answer: fact.value }
      : { question: `Write the formula for: ${fact.label}`, answer: fact.value };
  }
  return { question: `What is meant by “${fact.label}”?`, answer: fact.value };
}

function fromNotes(text: string, difficulty: Difficulty): CheatSheet {
  const random = seededRandom(text + difficulty);
  const sentences = splitSentences(text);
  const facts = extractFacts(sentences);
  const prose = sentences.filter((s) => s.length >= 25);
  const summarySource = prose.length > 0 ? prose : sentences;

  const wanted = difficulty === "quick" ? 4 : 5;
  const summary = spread(summarySource, wanted).map((s) =>
    difficulty === "quick" && s.length > 110 ? `${s.slice(0, 107).trimEnd()}…` : s,
  );
  const tips = [
    "Tip: add more notes to get a fuller summary.",
    "Tip: include definitions written as “Term: meaning”.",
    "Tip: include formulas and dates on their own lines.",
    "Tip: paste a whole chapter section for best results.",
  ];
  for (const tip of tips) {
    if (summary.length >= 4) break;
    summary.push(tip);
  }

  // Flashcards: facts first, then fill-in-the-blank cards from the notes.
  const flashcards: Flashcard[] = facts.slice(0, 5).map(factToFlashcard);
  const wordPool = [...new Set(sentences.flatMap(keywordsOf))];
  const clozes: { sentence: string; word: string }[] = [];
  for (let rank = 0; rank < 3; rank++) {
    for (const sentence of summarySource) {
      const word = keywordsOf(sentence)[rank];
      if (word) clozes.push({ sentence, word });
    }
  }
  for (const cloze of clozes) {
    if (flashcards.length >= 5) break;
    flashcards.push({
      question: `Fill in the blank: ${blankOut(cloze.sentence, cloze.word)}`,
      answer: cloze.word,
    });
  }
  const fallbackCards: Flashcard[] = [
    { question: "What is the main idea of these notes?", answer: sentences[0] ?? text },
    { question: "Which point here is most likely to be on the exam?", answer: "Pick one, then explain it aloud without looking." },
    { question: "How would you explain these notes to a friend?", answer: "If you can teach it simply, you know it." },
    { question: "What example fits these notes?", answer: "Think of one from class or your textbook." },
    { question: "What is still unclear in these notes?", answer: "Write it down and ask your teacher tomorrow." },
  ];
  for (const card of fallbackCards) {
    if (flashcards.length >= 5) break;
    flashcards.push(card);
  }

  // Quiz: match terms to meanings, then fill-in-the-blank, then study questions.
  const quiz: QuizQuestion[] = [];
  const terms = facts.filter((f) => f.kind === "term");
  if (terms.length >= 4) {
    for (const term of terms.slice(0, 3)) {
      const others = shuffle(terms.filter((t) => t.label !== term.label), random).slice(0, 3);
      const options = shuffle([term.label, ...others.map((t) => t.label)], random);
      quiz.push({
        question: `Which term matches this description? “${term.value}”`,
        options,
        correctIndex: options.indexOf(term.label),
        explanation: `${term.label}: ${term.value}`,
      });
    }
  }
  for (const cloze of shuffle(clozes, random)) {
    if (quiz.length >= 5) break;
    const lower = cloze.word.toLowerCase();
    const candidates = [...wordPool, ...FILLER_WORDS].filter((w) => w.toLowerCase() !== lower);
    const distractors = [...new Set(shuffle(candidates, random).map((w) => w.toLowerCase()))].slice(0, 3);
    if (distractors.length < 3) continue;
    const options = shuffle([lower, ...distractors], random);
    quiz.push({
      question: `Fill in the blank: ${blankOut(cloze.sentence, cloze.word)}`,
      options,
      correctIndex: options.indexOf(lower),
      explanation: cloze.sentence,
    });
  }
  for (const q of STUDY_QUESTIONS) {
    if (quiz.length >= 5) break;
    quiz.push(toQuizQuestion(q, random));
  }

  return {
    title: notesTitle(sentences[0] ?? "My notes"),
    difficulty,
    source: "notes",
    summary,
    facts,
    flashcards: flashcards.slice(0, 5),
    quiz: quiz.slice(0, 5),
  };
}

/** Picks `count` items spread evenly across the list, keeping their order. */
function spread<T>(items: T[], count: number): T[] {
  if (items.length <= count) return [...items];
  const out: T[] = [];
  for (let i = 0; i < count; i++) {
    const item = items[Math.floor((i * items.length) / count)];
    if (item !== undefined) out.push(item);
  }
  return out;
}

function notesTitle(firstLine: string): string {
  const words = firstLine.replace(/[.:!?]+$/, "").split(/\s+/);
  return words.length <= 6 ? words.join(" ") : "My Notes";
}
