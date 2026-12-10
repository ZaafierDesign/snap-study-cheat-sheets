import katex from "katex";

import { splitMath } from "@/lib/examsnap/math";

/** Text from the AI, with its LaTeX segments drawn by KaTeX. */
export function MathText({ text }: { text: string }) {
  return (
    <>
      {splitMath(text).map((part, i) =>
        part.math ? (
          <span
            key={i}
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(part.value, { throwOnError: false, strict: false }),
            }}
          />
        ) : (
          <span key={i}>{part.value}</span>
        ),
      )}
    </>
  );
}
