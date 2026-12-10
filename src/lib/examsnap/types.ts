export type Difficulty = "school" | "college" | "jee_neet" | "jee_advanced";
export type InputMode = "topic" | "notes";

export interface GenerateInput {
  mode: InputMode;
  text: string;
  difficulty: Difficulty;
}

export type FactKind = "formula" | "date" | "term" | "tip";

export interface Fact {
  kind: FactKind;
  label: string;
  value: string;
}

export interface Flashcard {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  /** Step-by-step reasoning for the correct answer. */
  steps: string[];
}

export interface CheatSheet {
  title: string;
  difficulty: Difficulty;
  summary: string[];
  facts: Fact[];
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  school: "School",
  college: "College",
  jee_neet: "JEE/NEET",
  jee_advanced: "JEE Advanced",
};
