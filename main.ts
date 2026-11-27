// Weirdest Job Title: Blind Judge Showdown
// Entry program: writes a single job title of at most 60 characters
// to entry.txt inside the output directory make.fun provides.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOB_TITLE = "Senior Apologizer for Dogs That Bit the Mailman";

// The sealed gate accepts UTF-8 text of 1 to 60 characters that is not
// whitespace alone. Count code points so multi-byte characters count once.
function passesGate(text: string): string | null {
  const points = Array.from(text);
  if (points.length === 0) return "empty entry: gate needs at least 1 character";
  if (points.length > 60) return `entry is ${points.length} characters; gate allows at most 60`;
  if (text.trim() === "") return "entry is whitespace-only";
  return null;
}

function main(): void {
  const problem = passesGate(JOB_TITLE);
  if (problem !== null) {
    console.error(`gate check failed: ${problem}`);
    process.exit(1);
  }

  const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(destination, { recursive: true });
  writeFileSync(join(destination, "entry.txt"), JOB_TITLE, "utf8");
  console.log(`wrote entry.txt (${Array.from(JOB_TITLE).length} characters)`);
}

main();
