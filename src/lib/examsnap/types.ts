export type Difficulty = "school" | "college" | "quick";
export type InputMode = "topic" | "notes";

export interface GenerateInput {
  mode: InputMode;
  text: string;
  difficulty: Difficulty;
}

export type FactKind = "formula" | "date" | "term";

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
  explanation: string;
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
  quick: "Quick Revision",
};
