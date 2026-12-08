import { Copy, Printer } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionCardProps {
  title: string;
  hint?: string;
  /** Hidden on paper when the student prints a different single card. */
  hiddenInPrint: boolean;
  onCopy: () => void;
  onPrint: () => void;
  children: ReactNode;
}

export function SectionCard({ title, hint, hiddenInPrint, onCopy, onPrint, children }: SectionCardProps) {
  return (
    <section
      aria-label={title}
      className={cn(
        "rounded-3xl border border-border bg-card p-5 shadow-card sm:p-7 print:break-inside-avoid print:rounded-none print:border-0 print:p-0 print:pb-6",
        hiddenInPrint && "print:hidden",
      )}
    >
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">{title}</h2>
          {hint && <p className="mt-1 text-sm text-muted-foreground print:hidden">{hint}</p>}
        </div>
        <div className="flex shrink-0 gap-1.5 print:hidden">
          <IconButton label={`Copy ${title}`} onClick={onCopy}>
            <Copy className="size-4" aria-hidden />
          </IconButton>
          <IconButton label={`Print ${title}`} onClick={onPrint}>
            <Printer className="size-4" aria-hidden />
          </IconButton>
        </div>
      </header>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-accent"
    >
      {children}
    </button>
  );
}
