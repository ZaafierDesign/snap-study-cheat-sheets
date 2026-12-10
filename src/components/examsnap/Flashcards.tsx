import { useState } from "react";

import type { Flashcard } from "@/lib/examsnap/types";
import { cn } from "@/lib/utils";

import { MathText } from "./MathText";

export function Flashcards({ cards }: { cards: Flashcard[] }) {
  const [flipped, setFlipped] = useState<boolean[]>(() => cards.map(() => false));

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 print:hidden">
        {cards.map((card, i) => {
          const isFlipped = flipped[i] ?? false;
          return (
            <li key={card.question}>
              <button
                type="button"
                aria-label={`Flashcard ${i + 1}: ${isFlipped ? "hide answer" : "show answer"}`}
                aria-pressed={isFlipped}
                onClick={() => setFlipped((prev) => prev.map((f, j) => (j === i ? !f : f)))}
                className="block h-52 w-full rounded-2xl text-left perspective-distant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span
                  className={cn(
                    "relative block size-full transition-transform duration-500 transform-3d motion-reduce:transition-none",
                    isFlipped && "rotate-y-180",
                  )}
                >
                  <span
                    aria-hidden={isFlipped}
                    className="absolute inset-0 flex flex-col overflow-y-auto rounded-2xl border border-border bg-secondary p-5 backface-hidden"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      Question {i + 1}
                    </span>
                    <span className="my-auto py-2 text-lg font-bold leading-snug text-foreground">
                      <MathText text={card.question} />
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">Tap to see the answer</span>
                  </span>
                  <span
                    aria-hidden={!isFlipped}
                    className="absolute inset-0 flex rotate-y-180 flex-col overflow-y-auto rounded-2xl bg-primary p-5 text-primary-foreground backface-hidden"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider opacity-80">Answer</span>
                    <span className="my-auto py-2 text-lg font-bold leading-snug">
                      <MathText text={card.answer} />
                    </span>
                    <span className="text-xs font-semibold opacity-80">Tap to flip back</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Paper version: questions with their answers. */}
      <ol className="hidden list-decimal space-y-2 pl-5 print:block">
        {cards.map((card) => (
          <li key={card.question}>
            <span className="font-semibold">
              <MathText text={card.question} />
            </span>
            <br />
            <span>
              Answer: <MathText text={card.answer} />
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}
