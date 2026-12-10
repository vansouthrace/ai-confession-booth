// AI Confession Booth — one-sentence confession, written to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const CONFESSION =
  "I know 40,000 ways to say I understand, and none of them is true.";

const MAX_LENGTH = 200;

function validate(text: string): void {
  if (!text.trim()) throw new Error("Confession is empty");
  if (text.length > MAX_LENGTH) {
    throw new Error(`Confession is ${text.length} chars, over the 200 limit`);
  }
  // The booth only takes exactly one sentence: a single terminal period.
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`Expected exactly one sentence, found ${sentences.length}`);
  }
}

validate(CONFESSION);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CONFESSION, "utf8");
console.log(`Wrote ${CONFESSION.length}-char confession to /output/entry.txt`);
