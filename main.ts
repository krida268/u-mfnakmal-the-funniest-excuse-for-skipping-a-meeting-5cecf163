// The Funniest Excuse for Skipping a Meeting — make.fun entry.
// Writes one funny single-line excuse (91 chars, within the 1-200 gate)
// to /output/entry.txt, via the MAKEFUN_OUTPUT_DIR env var locally.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, I have a conflicting appointment with the work this meeting was supposed to replace.";

// Gate guard: the sealed scorer requires UTF-8 text of 1-200 chars,
// a single line, not only whitespace. Fail loudly instead of
// submitting an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-200 gate`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
