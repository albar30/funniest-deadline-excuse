// The Funniest Deadline Excuse — make.fun bounty entry.
//
// A program/v1 entry: it writes one line of text, at most 120 characters,
// to /output/entry.txt. That line is the entry the judge compares pairwise.
//
// The line was picked against the judge brief: it has to be an excuse a
// human would really give for missing a deadline, it needs a real laugh
// from surprise (not a mild smile), a concrete human detail, wording a
// real person would actually say out loud, and fresh wording nobody has
// heard a hundred times. A neighbour's goat eating the printed notes and
// swallowing the deadline whole hits all five: concrete animal, a spoken
// sentence, and the punchline "the deadline is now in the goat" is a
// surprise nobody sees coming.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one excuse, spoken out loud. The goat did it.
const ENTRY =
  "My neighbor's goat got loose and ate my printed notes, so technically the deadline is now in the goat.";

const MAX_CHARS = 120;
const OUTPUT_PATH = "/output/entry.txt";

function charCount(text: string): number {
  // Count Unicode code points, not UTF-16 units, so the gate's
  // 1-to-120 character window is measured the way a reader sees it.
  return [...text].length;
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  const n = charCount(text);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be 1 to ${MAX_CHARS}`);
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync("/output", { recursive: true });
  // Write exactly the line: no trailing newline, so the file's byte
  // content is the entry itself and nothing else.
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${charCount(ENTRY)} characters to ${OUTPUT_PATH}`);
  console.log(ENTRY);
}

main();
