import { mkdirSync, writeFileSync } from "node:fs";

// Placard from 3026: one sentence of museum wall copy beside an ordinary
// 2026 household object. The object is a rice cooker: a squat lidded pot
// that sat on the counter and kept cooked rice warm for twelve hours, and
// announced each batch with a small red light and a click the household
// treated as a dinner bell. Deadpan, exact, quietly absurd; the label
// never explains the joke, and the sentence names the object, its habit,
// and the household's response in one breath. The program writes exactly
// this sentence to /output/entry.txt. One sentence, 1-280 characters,
// no line breaks, trailing period required by the gate.
const ENTRY =
  "Rice cooker, 2026: a squat lidded pot that kept cooked rice warm for twelve hours and announced each batch with a small red light and a click the household treated as a dinner bell.";

if (
  ENTRY.length === 0 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\r") ||
  ENTRY.length > 280 ||
  !ENTRY.endsWith(".")
) {
  throw new Error("ENTRY must be a single line of 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
