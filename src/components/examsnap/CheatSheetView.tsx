import { ArrowLeft, Copy, Printer } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  factsText,
  flashcardsText,
  formatForWhatsApp,
  quizText,
  summaryText,
} from "@/lib/examsnap/format";
import { DIFFICULTY_LABELS, type CheatSheet, type FactKind } from "@/lib/examsnap/types";

import { Flashcards } from "./Flashcards";
import { Quiz } from "./Quiz";
import { SectionCard } from "./SectionCard";

type SectionId = "summary" | "facts" | "flashcards" | "quiz";

const KIND_LABELS: Record<FactKind, string> = { formula: "Formula", date: "Date", term: "Term" };

const SOURCE_NOTES: Record<CheatSheet["source"], string> = {
  example: "Demo mode: this is a built-in example sheet, not live AI.",
  notes: "Demo mode: built directly from your notes, without AI.",
  outline:
    "Demo mode: there is no built-in example for this topic, so this is a study outline to fill in. Try Photosynthesis, Newton's Laws or French Revolution, or paste your notes.",
};

async function copyText(text: string, what: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${what} copied`);
  } catch {
    toast.error("Couldn't copy. Select the text and copy it by hand.");
  }
}

export function CheatSheetView({ sheet, onBack }: { sheet: CheatSheet; onBack: () => void }) {
  // When set, only that card goes to paper.
  const [printOnly, setPrintOnly] = useState<SectionId | null>(null);

  useEffect(() => {
    if (!printOnly) return;
    const done = () => setPrintOnly(null);
    window.addEventListener("afterprint", done, { once: true });
    window.print();
    return () => window.removeEventListener("afterprint", done);
  }, [printOnly]);

  const hidden = (id: SectionId) => printOnly !== null && printOnly !== id;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-20 sm:px-6 print:max-w-none print:p-0">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center print:hidden">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 justify-self-start rounded-full px-1 py-2 text-sm font-bold text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          New cheat sheet
        </button>
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <button
            type="button"
            onClick={() => copyText(formatForWhatsApp(sheet), "Cheat sheet")}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-secondary px-5 text-sm font-bold text-secondary-foreground transition-colors hover:bg-accent sm:text-base"
          >
            <Copy className="size-4" aria-hidden />
            Copy All
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground shadow-soft sm:text-base"
          >
            <Printer className="size-4" aria-hidden />
            Print / Save PDF
          </button>
        </div>
      </div>

      <header className="pb-6 print:pb-4">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">
          {DIFFICULTY_LABELS[sheet.difficulty]} cheat sheet
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl print:text-3xl">
          {sheet.title}
        </h1>
        <p className="mt-3 rounded-2xl bg-muted px-4 py-2.5 text-sm text-muted-foreground print:hidden">
          {SOURCE_NOTES[sheet.source]}
        </p>
      </header>

      <div className="space-y-5 print:space-y-0">
        <SectionCard
          title="1-Minute Summary"
          hiddenInPrint={hidden("summary")}
          onCopy={() => copyText(summaryText(sheet.summary), "Summary")}
          onPrint={() => setPrintOnly("summary")}
        >
          <ul className="space-y-3">
            {sheet.summary.map((point) => (
              <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-base leading-relaxed text-foreground sm:text-lg">
                <span className="mt-2.5 size-2 rounded-full bg-primary" aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard
          title="Key Formulas, Dates & Terms"
          hint="The facts to memorise."
          hiddenInPrint={hidden("facts")}
          onCopy={() => copyText(factsText(sheet.facts), "Key facts")}
          onPrint={() => setPrintOnly("facts")}
        >
          {sheet.facts.length === 0 ? (
            <p className="text-base text-muted-foreground">
              No formulas, dates or terms were found in your notes. Write them as “Term: meaning” to have
              them picked out.
            </p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {sheet.facts.map((fact) => (
                <li
                  key={`${fact.label}-${fact.value}`}
                  className="rounded-2xl border border-highlight-border bg-highlight p-4 print:break-inside-avoid"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-highlight-foreground">
                    {KIND_LABELS[fact.kind]}
                  </p>
                  <p className="mt-1 text-lg font-extrabold leading-snug text-foreground">{fact.label}</p>
                  <p className="mt-1 wrap-break-word text-base leading-relaxed text-foreground/85">{fact.value}</p>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>

        <SectionCard
          title="Interactive Flashcards"
          hint="Tap a card to flip it."
          hiddenInPrint={hidden("flashcards")}
          onCopy={() => copyText(flashcardsText(sheet.flashcards), "Flashcards")}
          onPrint={() => setPrintOnly("flashcards")}
        >
          <Flashcards cards={sheet.flashcards} />
        </SectionCard>

        <SectionCard
          title="5-Question Mini Quiz"
          hint="Pick an answer to check it straight away."
          hiddenInPrint={hidden("quiz")}
          onCopy={() => copyText(quizText(sheet.quiz), "Quiz")}
          onPrint={() => setPrintOnly("quiz")}
        >
          <Quiz questions={sheet.quiz} />
        </SectionCard>
      </div>
    </div>
  );
}
