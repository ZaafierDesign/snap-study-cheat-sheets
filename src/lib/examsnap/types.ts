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

/** "example" = built-in demo topic, "notes" = built from pasted notes, "outline" = placeholder layout. */
export type SheetSource = "example" | "notes" | "outline";

export interface CheatSheet {
  title: string;
  difficulty: Difficulty;
  source: SheetSource;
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
