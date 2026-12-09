import type { GenerateInput } from "./types";

export const MIN_TOPIC_LENGTH = 2;
export const MAX_TOPIC_LENGTH = 200;
export const MIN_NOTES_LENGTH = 40;
export const MAX_NOTES_LENGTH = 20_000;

/** Returns a message when the input cannot be used, otherwise null. */
export function validateInput(input: GenerateInput): string | null {
  const text = input.text.trim();
  if (input.mode === "topic") {
    if (text.length < MIN_TOPIC_LENGTH) return "Type a topic first, like “Photosynthesis”.";
    if (text.length > MAX_TOPIC_LENGTH) return "That topic is too long. Keep it to a short phrase, or use Paste Notes.";
    return null;
  }
  if (text.length < MIN_NOTES_LENGTH) return "Paste a few more lines of notes so there is enough to work with.";
  if (text.length > MAX_NOTES_LENGTH) return "Those notes are too long. Paste one chapter or section at a time.";
  return null;
}
