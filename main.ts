// Last Cookie Excuse: writes one line to <output dir>/entry.txt.
// Node 22.18+ runs this file as it is. Standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line from the local pairwise tournament (see README.md).
const LINE: string =
  "The dog was about to eat the last Christmas cookie. We don't have a dog. That's how fast I acted.";

const MAX_CHARS: number = 120;

function countChars(text: string): number {
  // Count code points, the same way a reader counts characters.
  return Array.from(text).length;
}

function main(): void {
  const length = countChars(LINE);
  if (length < 1 || length > MAX_CHARS || LINE.trim().length === 0) {
    throw new Error("entry line fails the gate: " + length + " characters");
  }

  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  // Exactly the line: UTF-8, no trailing newline, so the bytes never vary.
  writeFileSync(join(outputDir, "entry.txt"), LINE, { encoding: "utf8" });
}

main();
