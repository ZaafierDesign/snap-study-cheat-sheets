import { Zap } from "lucide-react";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft">
        <Zap className="size-5" fill="currentColor" aria-hidden />
      </span>
      <span className="text-xl font-extrabold tracking-tight text-foreground">ExamSnap</span>
    </span>
  );
}
