// Furniture, Two Stops Past Mine — one-line entry.
//
// A clothing failure turns into a shame trap: standing up would announce the broken zipper to the whole carriage, so the narrator stays seated past their stop and pays double lateness. The furniture beat lands the social invisibility that made sitting still feel safer.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "My zipper broke on the train";
const choice = "so I stayed seated two stops past mine rather than stand up and announce it";
const payoff = "to a carriage that had already decided I was furniture.";

const line = `${setup}, ${choice} ${payoff}`;

// Gate validation: the scorer requires UTF-8 text of 1 to 200
// characters on a single line. Character counting here counts
// Unicode code points, matching the published gate.
const characterCount = [...line].length;

if (characterCount < 1 || characterCount > 200) {
  throw new Error("Line is outside the 1 to 200 character gate.");
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Line must be a single line.");
}

if (line.trim().length === 0) {
  throw new Error("Line must not be only white space.");
}

// The grader mounts the repository read-only, so the entry writes
// only inside the output directory provided by the harness.
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line + "\n", "utf8");
