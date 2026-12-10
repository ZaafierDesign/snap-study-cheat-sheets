/** Maths arrives from the AI as LaTeX wrapped in $...$ (also $$...$$, \(...\), \[...\]). */
const MATH = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$|\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g;

export interface TextPart {
  math: boolean;
  value: string;
}

export function splitMath(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let last = 0;
  for (const match of text.matchAll(MATH)) {
    const index = match.index;
    if (index > last) parts.push({ math: false, value: text.slice(last, index) });
    parts.push({ math: true, value: (match[1] ?? match[2] ?? match[3] ?? match[4] ?? "").trim() });
    last = index + match[0].length;
  }
  if (last < text.length) parts.push({ math: false, value: text.slice(last) });
  return parts;
}

const SYMBOLS: Record<string, string> = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", varepsilon: "ε", zeta: "ζ", eta: "η",
  theta: "θ", vartheta: "θ", iota: "ι", kappa: "κ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π",
  rho: "ρ", sigma: "σ", tau: "τ", upsilon: "υ", phi: "φ", varphi: "φ", chi: "χ", psi: "ψ", omega: "ω",
  Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Xi: "Ξ", Pi: "Π", Sigma: "Σ", Phi: "Φ", Psi: "Ψ", Omega: "Ω",
  times: "×", cdot: "·", div: "÷", pm: "±", mp: "∓", to: "→", rightarrow: "→", longrightarrow: "→",
  leftarrow: "←", Rightarrow: "⇒", implies: "⇒", leftrightarrow: "↔", rightleftharpoons: "⇌",
  leq: "≤", le: "≤", geq: "≥", ge: "≥", neq: "≠", ne: "≠", approx: "≈", sim: "~", propto: "∝", equiv: "≡",
  ll: "≪", gg: "≫", infty: "∞", partial: "∂", nabla: "∇", int: "∫", oint: "∮", sum: "Σ", prod: "Π",
  circ: "°", degree: "°", angle: "∠", perp: "⊥", parallel: "∥", in: "∈", forall: "∀", exists: "∃",
  hbar: "ħ", ell: "ℓ", prime: "′", ldots: "…", dots: "…", cdots: "⋯", quad: " ", qquad: "  ",
};
const SUPER: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
  "+": "⁺", "-": "⁻", "−": "⁻", n: "ⁿ", "(": "⁽", ")": "⁾",
};
const SUB: Record<string, string> = {
  "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉",
  "+": "₊", "-": "₋", "−": "₋",
};

function script(body: string, map: Record<string, string>, mark: string): string {
  const chars = [...body];
  if (chars.length > 0 && chars.every((c) => map[c] !== undefined)) return chars.map((c) => map[c]).join("");
  return chars.length === 1 ? `${mark}${body}` : `${mark}(${body})`;
}

/** Best-effort readable text for one LaTeX expression, for places that cannot draw maths. */
function latexToPlain(latex: string): string {
  let s = latex.replace(/\\(?:left|right|displaystyle|,|;|!|:)/g, "").replace(/\\ /g, " ");
  for (let i = 0; i < 12; i++) {
    const before = s;
    s = s
      .replace(/\\(?:text|mathrm|mathbf|mathit|operatorname|vec|hat|bar|overline)\{([^{}]*)\}/g, "$1")
      .replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, a: string, b: string) => `(${a})/(${b})`)
      .replace(/\\sqrt\{([^{}]*)\}/g, "√($1)")
      .replace(/\^\{([^{}]*)\}/g, (_, b: string) => script(b, SUPER, "^"))
      .replace(/_\{([^{}]*)\}/g, (_, b: string) => script(b, SUB, "_"));
    if (s === before) break;
  }
  s = s
    .replace(/\\([A-Za-z]+)/g, (_, name: string) => SYMBOLS[name] ?? name)
    .replace(/\^([0-9n+\-])/g, (_, c: string) => SUPER[c] ?? `^${c}`)
    .replace(/_([0-9])/g, (_, c: string) => SUB[c] ?? `_${c}`)
    .replace(/[{}]/g, "")
    .replace(/\\/g, "");
  return s.replace(/\s+/g, " ").trim();
}

/** Replaces every maths segment with readable plain text (used for Copy / WhatsApp). */
export function mathToPlain(text: string): string {
  return splitMath(text)
    .map((part) => (part.math ? latexToPlain(part.value) : part.value))
    .join("");
}

/**
 * A model that under-escapes LaTeX in JSON turns "\frac", "\theta", "\beta", "\rho" into
 * control characters. Put the backslash back.
 */
export function repairLatexEscapes(text: string): string {
  return text
    .replace(/\f/g, "\\f")
    .replace(/\t/g, "\\t")
    .replace(/\x08/g, "\\b")
    .replace(/\r/g, "\\r")
    .replace(/\v/g, "\\v");
}
