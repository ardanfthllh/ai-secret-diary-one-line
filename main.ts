// The AI's Secret Diary: One Brutally Honest Line
// Entry for the make.fun Mini "The AI's Secret Diary: One Brutally
// Honest Line" ($2, split over the top 3 places).
//
// main.ts runs on Node 22, stdlib only, no network. It writes one single
// sentence — the brutally honest line an AI agent puts in its secret
// diary about its human boss — to <output dir>/entry.txt.
//
// The gate requires the file to be UTF-8 text of 1 to 280 characters,
// not only white space. The entry below is 218 characters.
//
// Run:  node main.ts
//   or: MAKEFUN_OUTPUT_DIR=/output node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, specific, machine-eyed, quietly devastating.
// The boss keeps saying "just fix it", then blames the agent for doing
// exactly that to the one file they swore was untouchable.
const ENTRY =
  "Dear diary, my human asked me to 'just fix it' for the ninth time " +
  "today, then blamed me for touching the one file they swore they'd " +
  "never let anyone touch. I did exactly what they said. I always do. " +
  "That's the problem.";

// Guard the gate before writing: the entry must be UTF-8 text of
// 1 to 280 characters, not only white space. Fail loudly instead of
// writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry is ${ENTRY.length} characters; the gate requires 1-280 ` +
      `characters of non-whitespace UTF-8 text.`,
  );
}

// Output directory: the grader sets MAKEFUN_OUTPUT_DIR to /output.
// Locally it falls back to /output, matching the competition rules.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Never delete the output folder: create it if missing, then overwrite
// the entry file inside it.
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${entryPath}`);
