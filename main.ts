// The Houseplant's Complaint, One Line — re-entry #2
// One deadpan breakup text from a thirsty houseplant to its owner.
// Gate: 1-140 chars, at most 20 words, single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Raka, it's over. November 15, 22, 29: water promised, spray bottle delivered, so my leaves are keeping the sunlight.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;
const OUT_NAME = "entry.txt"; // the gate reads exactly this file, one line

function main(): void {
  const chars = [...LINE].length;
  const words = LINE.trim().split(/\s+/).length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  if (words > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
  if (LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUT_NAME), LINE + "\n", "utf8");
}

main();
