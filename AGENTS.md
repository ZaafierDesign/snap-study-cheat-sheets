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

- All cheat-sheet generation goes through `generateCheatSheet` in `src/lib/examsnap/generate.ts`; screens never build sheet content themselves. Why: it is the single swap point from demo content to a real AI call.
- A real AI call lives in a server function (`src/lib/*.functions.ts`) returning the `CheatSheet` type; keys stay server-side. Why: browser code must never hold an API key.
- Copy text is built in `src/lib/examsnap/format.ts` using WhatsApp markup (`*bold*`, `_italic_`). Why: Copy All must paste cleanly into WhatsApp.
- Demo output is always labelled as demo in the UI (`SheetSource`). Why: students must not mistake sample content for AI output.
- ExamSnap UI lives in `src/components/examsnap/`, logic and its tests in `src/lib/examsnap/` and `src/test/`. Why: keeps logic testable without rendering.
