import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'The last Christmas cookie sat through nine minutes of "no, you have it." I ate it so Aunt Carol could finally go home.';

// Gate: the contest accepts a single line of 1-120 characters. Count Unicode
// code points (not UTF-16 units) and refuse to write anything if the line is
// empty, too long, or contains a line break, so a bad edit fails loudly
// instead of producing an invalid entry.
const length = [...LINE].length;
if (length < 1 || length > 120 || /[\r\n]/.test(LINE)) {
  throw new Error(`Entry must be one line of 1-120 code points, got ${length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

// Exactly the line, UTF-8, no trailing newline.
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
