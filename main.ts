// One-Sentence Moon Restaurant Review — entry program.
// Writes a single-sentence restaurant review of the Moon to /output/entry.txt.
// Gate (from the kit RULES): UTF-8 text, 1-240 characters, not only whitespace.
// The review is a fixed, hand-written sentence (v1 of three versions); the program
// self-checks the gate before writing so an invalid output can never be shipped.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Five stars for the view alone — Earth over the crater rim like a blue lamp — but the menu is freeze-dried dust served by a waiter in a spacesuit, so book the window table, skip the food, and expect a bill that charges by the light-year.";

const chars = [...REVIEW].length;
if (chars < 1 || chars > 240) {
  throw new Error(`gate: review is ${chars} characters, must be 1-240`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("gate: review is only whitespace");
}
if (
  (REVIEW.match(/\./g) ?? []).length !== 1 ||
  !REVIEW.endsWith(".") ||
  /[!?]/.test(REVIEW) ||
  REVIEW.includes("\n")
) {
  throw new Error("gate: review must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
