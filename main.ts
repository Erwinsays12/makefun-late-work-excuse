// One Line Only: The Late-for-Work Excuse Contest.
// Writes a single funny excuse line to /output/entry.txt.
// Deterministic: no clock, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I got stuck behind a funeral procession for a goldfish. The whole street stopped. I couldn't overtake grief.";

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line must be 1-120 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify the written file round-trips exactly: same text, valid UTF-8,
// still inside the 1-120 character gate.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
if (written.length < 1 || written.length > 120) {
  throw new Error(`entry.txt must be 1-120 characters, got ${written.length}`);
}
