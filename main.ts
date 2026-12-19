// Last Cookie Excuse - make.fun entry.
// Writes the one-line excuse to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
// No dependencies; run with Node 22.18+ (native TypeScript type stripping).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CODE_POINTS = 120;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK_CODE_POINTS = [0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029];

const LINE: string =
  'Uncle Ray said "I couldn\'t possibly" four times and was winding up for a fifth. I ate the last cookie as a mercy.';

function validate(line: string): string {
  const chars = Array.from(line);
  if (chars.length === 0) {
    throw new Error("Entry line is empty.");
  }
  if (chars.length > MAX_CODE_POINTS) {
    throw new Error(
      `Entry line is ${chars.length} code points; the limit is ${MAX_CODE_POINTS}.`,
    );
  }
  for (const ch of chars) {
    if (LINE_BREAK_CODE_POINTS.includes(ch.codePointAt(0) ?? -1)) {
      throw new Error("Entry line must not contain a line break.");
    }
  }
  return line;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const line = validate(LINE);
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, line, { encoding: "utf8" });
  console.log(`Wrote ${chars(line)} characters to ${target}`);
}

function chars(line: string): number {
  return Array.from(line).length;
}

main();
