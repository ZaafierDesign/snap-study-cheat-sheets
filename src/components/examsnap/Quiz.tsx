import { Check, RotateCcw, X } from "lucide-react";
import { useState } from "react";

import { optionLetter, scoreQuiz } from "@/lib/examsnap/format";
import type { QuizQuestion } from "@/lib/examsnap/types";
import { cn } from "@/lib/utils";

import { MathText } from "./MathText";

export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const finished = answers.every((a) => a !== null);
  const score = scoreQuiz(questions, answers);

  function choose(questionIndex: number, optionIndex: number) {
    setAnswers((prev) => prev.map((a, i) => (i === questionIndex && a === null ? optionIndex : a)));
  }

  return (
    <div>
      <ol className="space-y-7">
        {questions.map((q, qi) => {
          const chosen = answers[qi] ?? null;
          const answered = chosen !== null;
          const correct = chosen === q.correctIndex;
          return (
            <li key={q.question} className="print:break-inside-avoid">
              <p className="text-base font-bold leading-snug text-foreground sm:text-lg">
                <span className="text-primary">{qi + 1}.</span> <MathText text={q.question} />
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((option, oi) => {
                  const isCorrect = oi === q.correctIndex;
                  const isChosen = oi === chosen;
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={answered}
                      onClick={() => choose(qi, oi)}
                      className={cn(
                        "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border px-4 py-3 text-left text-base font-semibold transition-colors print:border-0 print:px-0 print:py-0.5 print:font-normal",
                        !answered && "border-border bg-background text-foreground hover:border-primary hover:bg-secondary",
                        answered && isCorrect && "border-success bg-success-soft text-foreground",
                        answered && isChosen && !isCorrect && "border-destructive bg-danger-soft text-foreground",
                        answered && !isCorrect && !isChosen && "border-border bg-background text-muted-foreground",
                      )}
                    >
                      <span className="flex size-7 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground print:bg-transparent">
                        {optionLetter(oi)}
                      </span>
                      <span className="min-w-0 wrap-break-word">
                        <MathText text={option} />
                      </span>
                      <span className="print:hidden">
                        {answered && isCorrect && <Check className="size-5 text-success" aria-label="Correct answer" />}
                        {answered && isChosen && !isCorrect && (
                          <X className="size-5 text-destructive" aria-label="Your answer, wrong" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div role="status" className="mt-3 rounded-2xl bg-muted p-4 print:hidden">
                  <p className={cn("text-base font-bold", correct ? "text-success" : "text-destructive")}>
                    {correct ? "Correct!" : `Not quite — the answer is ${optionLetter(q.correctIndex)}.`}
                  </p>
                  {q.steps.length > 0 && (
                    <>
                      <p className="mt-3 text-sm font-bold text-foreground">
                        Why {optionLetter(q.correctIndex)} is correct, step by step
                      </p>
                      <ol className="mt-2 space-y-2">
                        {q.steps.map((step, si) => (
                          <li
                            key={si}
                            className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-base leading-relaxed text-foreground"
                          >
                            <span className="mt-0.5 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                              {si + 1}
                            </span>
                            <span className="min-w-0 wrap-break-word">
                              <MathText text={step} />
                            </span>
                          </li>
                        ))}
                      </ol>
                    </>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {finished && (
        <div
          role="status"
          className="mt-7 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl bg-secondary p-5 print:hidden"
        >
          <div className="min-w-0">
            <p className="text-2xl font-extrabold text-foreground">
              You scored {score} / {questions.length}
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {score === questions.length
                ? "Perfect — you're exam ready!"
                : score >= 3
                  ? "Nice work. Review the ones you missed."
                  : "Read the summary again, then retry."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAnswers(questions.map(() => null))}
            className="flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
          >
            <RotateCcw className="size-4" aria-hidden />
            Try again
          </button>
        </div>
      )}

      <p className="mt-4 hidden text-sm print:block">
        Answers: {questions.map((q, i) => `${i + 1}-${optionLetter(q.correctIndex)}`).join(", ")}
      </p>
    </div>
  );
}
