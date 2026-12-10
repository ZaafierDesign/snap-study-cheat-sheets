<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## ExamSnap rules

- Cheat sheets come only from the `generateCheatSheet` server function (`src/lib/cheatsheet.functions.ts` -> `cheatsheet.server.ts`), called with `useServerFn` + `useMutation`; no built-in or sample sheet content anywhere. Why: the owner removed demo mode; every sheet must be real AI output.
- The model call uses `@lovable.dev/ai-gateway` (`streamResponse`, read to the end on the server) with strict JSON schema output. Why: buffered calls can outlast the request timeout; the key stays server-side.
- The model returns `correct` + `wrong[]`; `buildCheatSheet` in `src/lib/examsnap/sheet-schema.ts` shuffles options and enforces the fixed sizes. Why: the marked answer can never drift from the options, and counts never depend on the model.
- Input limits live in `src/lib/examsnap/validate.ts` and are checked in the form and again in the server function. Why: the endpoint is public and each call spends AI credits.
- Copy text is built in `src/lib/examsnap/format.ts` using WhatsApp markup (`*bold*`, `_italic_`). Why: Copy All must paste cleanly into WhatsApp.
- ExamSnap UI lives in `src/components/examsnap/`, client-safe logic in `src/lib/examsnap/`, tests in `src/test/`. Why: keeps logic testable without rendering.
- The model writes maths as LaTeX in `$...$`; every AI string is rendered through `MathText` (KaTeX) and copied through `mathToPlain` (`src/lib/examsnap/math.ts`). Why: raw LaTeX must never show on screen or in WhatsApp text.
- Per-level tailoring lives only in `LEVELS` in `cheatsheet.server.ts`, keyed by `Difficulty`. Why: one place to tune each exam level.
