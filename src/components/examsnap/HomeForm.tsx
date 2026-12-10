import { Loader2, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";

import { MAX_NOTES_LENGTH, MAX_TOPIC_LENGTH, validateInput } from "@/lib/examsnap/validate";
import {
  DIFFICULTY_LABELS,
  type Difficulty,
  type GenerateInput,
  type InputMode,
} from "@/lib/examsnap/types";
import { cn } from "@/lib/utils";

const MODES: { id: InputMode; label: string }[] = [
  { id: "topic", label: "Enter Topic" },
  { id: "notes", label: "Paste Notes" },
];
const EXAMPLE_TOPICS = ["Photosynthesis", "Newton's Laws", "French Revolution"];
const DIFFICULTIES: Difficulty[] = ["school", "college", "jee_neet", "jee_advanced"];

interface HomeFormProps {
  loading: boolean;
  /** Message from the last failed attempt, if any. */
  failure: string | null;
  onGenerate: (input: GenerateInput) => void;
}

export function HomeForm({ loading, failure, onGenerate }: HomeFormProps) {
  const [mode, setMode] = useState<InputMode>("topic");
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("school");
  const [error, setError] = useState<string | null>(null);
  const [showFailure, setShowFailure] = useState(true);
  const message = error ?? (showFailure && !loading ? failure : null);

  function submit(event: FormEvent) {
    event.preventDefault();
    const input: GenerateInput = { mode, text: mode === "topic" ? topic : notes, difficulty };
    const problem = validateInput(input);
    setError(problem);
    setShowFailure(!problem);
    if (!problem) onGenerate(input);
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="rounded-3xl border border-border bg-card p-5 text-left shadow-card sm:p-8"
    >
      <div role="tablist" aria-label="How to start" className="grid grid-cols-2 gap-1 rounded-full bg-secondary p-1">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            id={`tab-${m.id}`}
            aria-selected={mode === m.id}
            aria-controls={`panel-${m.id}`}
            onClick={() => {
              setMode(m.id);
              setError(null);
            }}
            className={cn(
              "rounded-full px-4 py-2.5 text-sm font-bold transition-colors sm:text-base",
              mode === m.id
                ? "bg-card text-primary shadow-card"
                : "text-secondary-foreground/70 hover:text-secondary-foreground",
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${mode}`} aria-labelledby={`tab-${mode}`} className="mt-5">
        {mode === "topic" ? (
          <>
            <label htmlFor="topic" className="sr-only">
              Topic
            </label>
            <input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Photosynthesis or Newton's Laws"
              autoComplete="off"
              maxLength={MAX_TOPIC_LENGTH}
              className="h-14 w-full rounded-2xl border border-input bg-background px-5 text-lg font-medium text-foreground outline-hidden placeholder:text-muted-foreground/70 focus:border-primary focus:ring-3 focus:ring-ring/25"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">Try:</span>
              {EXAMPLE_TOPICS.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => {
                    setTopic(example);
                    setError(null);
                  }}
                  className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-accent"
                >
                  {example}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <label htmlFor="notes" className="sr-only">
              Your notes
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={8}
              maxLength={MAX_NOTES_LENGTH}
              placeholder={"Paste your class notes here…"}
              className="w-full resize-y rounded-2xl border border-input bg-background px-5 py-4 text-base leading-relaxed text-foreground outline-hidden placeholder:text-muted-foreground/70 focus:border-primary focus:ring-3 focus:ring-ring/25"
            />
          </>
        )}
        {message && (
          <p role="alert" className="mt-3 text-sm font-semibold text-destructive">
            {message}
          </p>
        )}
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-bold text-foreground">Level</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {DIFFICULTIES.map((d) => (
            <label
              key={d}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/30 sm:px-5 sm:text-base",
                difficulty === d
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              <input
                type="radio"
                name="difficulty"
                value={d}
                checked={difficulty === d}
                onChange={() => setDifficulty(d)}
                className="sr-only"
              />
              {DIFFICULTY_LABELS[d]}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={loading}
        className="mt-7 flex h-16 w-full items-center justify-center gap-2.5 rounded-full bg-primary text-lg font-extrabold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:translate-y-0 disabled:opacity-80"
      >
        {loading ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden />
            Making your cheat sheet…
          </>
        ) : (
          <>
            <Sparkles className="size-5" aria-hidden />
            Generate Cheat Sheet
          </>
        )}
      </button>
      {loading && (
        <p role="status" className="mt-3 text-center text-sm text-muted-foreground">
          This usually takes 10 to 30 seconds.
        </p>
      )}
    </form>
  );
}
