// The Funniest Excuse for Skipping a Meeting
// make.fun bounty: u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163
// One line, max 200 characters. Run with: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "Sorry, I can't make the meeting — my calendar says I'm free, but my soul has a prior commitment to staring out the window.";

// Validation gate: exactly one line, 1–200 characters, non-empty.
if (LINE.length === 0) {
  throw new Error("LINE must not be empty.");
}
if (LINE.length > 200) {
  throw new Error(`LINE is ${LINE.length} characters; the limit is 200.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line.");
}

console.log(LINE);
console.log(`Characters: ${LINE.length}`);

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, `${LINE}\n`, "utf8");
console.log(`Wrote ${outPath}`);
