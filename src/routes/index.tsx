import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";

import { CheatSheetView } from "@/components/examsnap/CheatSheetView";
import { HomeForm } from "@/components/examsnap/HomeForm";
import { Logo } from "@/components/examsnap/Logo";
import { generateCheatSheet } from "@/lib/cheatsheet.functions";
import type { CheatSheet, GenerateInput } from "@/lib/examsnap/types";

const TITLE = "ExamSnap — AI Study & Exam Cheat-Sheet Maker (School, College, JEE & NEET)";
const DESCRIPTION =
  "Turn any topic or your class notes into a 1-page exam cheat sheet with a summary, key formulas, flashcards and a quiz. For School, College, JEE and NEET.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [sheet, setSheet] = useState<{ id: number; data: CheatSheet } | null>(null);
  const generate = useServerFn(generateCheatSheet);
  const mutation = useMutation({
    mutationFn: (input: GenerateInput) => generate({ data: input }),
    onSuccess: (result) => {
      if (!result.ok) return;
      setSheet((prev) => ({ id: (prev?.id ?? 0) + 1, data: result.sheet }));
      window.scrollTo({ top: 0 });
    },
  });
  const failure = mutation.isError
    ? "Something went wrong. Check your connection and try again."
    : mutation.data && !mutation.data.ok
      ? mutation.data.error
      : null;

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex w-full max-w-4xl items-center px-4 pt-6 sm:px-6 print:hidden">
        <button
          type="button"
          onClick={() => setSheet(null)}
          aria-label="ExamSnap home"
          className="rounded-xl"
        >
          <Logo />
        </button>
      </header>

      {sheet ? (
        <main>
          <CheatSheetView
            key={sheet.id}
            sheet={sheet.data}
            onBack={() => setSheet(null)}
          />
        </main>
      ) : (
        <main className="mx-auto w-full max-w-2xl px-4 pb-20 pt-12 text-center sm:px-6 sm:pt-20">
          <p className="inline-block rounded-full bg-secondary px-4 py-1.5 text-sm font-bold text-secondary-foreground">
            AI Study &amp; Exam Cheat-Sheet Maker
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground text-balance sm:text-6xl">
            Turn Any Topic Into a <span className="text-primary">1-Page Exam Cheat Sheet</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            A quick summary, the facts to memorise, flashcards and a mini quiz. No sign-up needed.
          </p>
          <div className="mt-10">
            <HomeForm loading={mutation.isPending} failure={failure} onGenerate={mutation.mutate} />
          </div>
        </main>
      )}
    </div>
  );
}
