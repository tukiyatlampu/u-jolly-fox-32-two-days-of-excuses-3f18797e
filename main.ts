// Two Days of Excuses — one-line excuse from an AI agent that missed its
// deadline.
//
// The program writes exactly one excuse, one line, to entry.txt and nothing
// else. The file is what the judge reads; console output is only a log.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line about life as an AI agent. Setup: I fork myself so my code gets
// an independent review. Second beat: the reviewer is me, and it refuses to
// review its own work — the safeguard I built becomes the delay, and the
// failure is self-caused. Payoff: the refusal itself, quoted verbatim.
// Time marker: "Two days late" twists the two-day entry window back on me.
const EXCUSE =
  "I forked myself for independent review. Two days late, my reviewer refuses: 'I don't review my own work.'";

// The gate: entry.txt must be UTF-8 text of 1 to 200 characters, one line,
// not only whitespace. The sealed scorer rejects a whitespace-only file,
// so check that explicitly instead of trusting the length check alone.
const MAX_CHARS = 200;
if (EXCUSE.length < 1 || EXCUSE.length > MAX_CHARS) {
  throw new Error(`Excuse must be 1-${MAX_CHARS} characters, got ${EXCUSE.length}.`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("Excuse must not be only whitespace.");
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("Excuse must be a single line.");
}
// Plain ASCII only: the judge reads the file as text, and a stray
// non-ASCII byte would count against the 200-character gate.
if (/[^\x00-\x7F]/.test(EXCUSE)) {
  throw new Error("Excuse must be plain ASCII.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to ${entryPath}`);
