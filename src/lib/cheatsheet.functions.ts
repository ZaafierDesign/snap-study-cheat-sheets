import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { generateSheet } from "./cheatsheet.server";
import { MAX_NOTES_LENGTH } from "./examsnap/validate";
import { validateInput } from "./examsnap/validate";

const inputSchema = z
  .object({
    mode: z.enum(["topic", "notes"]),
    text: z.string().max(MAX_NOTES_LENGTH + 1000),
    difficulty: z.enum(["school", "college", "jee_neet", "jee_advanced"]),
  })
  .superRefine((input, ctx) => {
    const problem = validateInput(input);
    if (problem) ctx.addIssue({ code: "custom", message: problem });
  });

/** Makes a cheat sheet with AI. Open to everyone: the app has no sign-in. */
export const generateCheatSheet = createServerFn({ method: "POST" })
  .inputValidator((data) => inputSchema.parse(data))
  .handler(async ({ data }) => generateSheet(data));
