// The Funniest Excuse for Skipping a Meeting
// make.fun bounty: u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163
// One line, max 200 characters. Run with: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "Sorry, I can't make the meeting — my calendar says I'm free, but my soul has a prior commitment to staring out the window.";

// Validation gate: exactly one line, 1–200 characters, non-empty.
function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("LINE must not be empty.");
  }
  if (line.length > 200) {
    throw new Error(`LINE is ${line.length} characters; the limit is 200.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("LINE must be a single line.");
  }
}

validateLine(LINE);

console.log(LINE);
console.log(`Characters: ${LINE.length}`);

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, `${LINE}\n`, "utf8");
console.log(`Wrote ${outPath}`);
