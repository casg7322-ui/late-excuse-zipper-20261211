// Furniture, Two Stops Past Mine — one-line entry.
//
// A clothing failure turns into a shame trap: standing up would announce the broken zipper to the whole carriage, so the narrator stays seated past their stop and pays double lateness. The furniture beat lands the social invisibility that made sitting still feel safer.
// Revision pass: "stand up" tightened to "stand", and the carriage
// no longer merely "decided" — it "quietly filed me under
// furniture", a drier, more repeatable payoff. Exact line pinned.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "My zipper broke on the train";
const choice = "so I stayed seated two stops past mine rather than stand and announce it";
const payoff = "to a carriage that had quietly filed me under furniture.";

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

// Pin the exact judged text: zipper anchor, two-stops cost and the
// filed-under-furniture payoff must survive any future edit.
const expectedLine =
  "My zipper broke on the train, so I stayed seated two stops past mine rather than stand and announce it to a carriage that had quietly filed me under furniture.";
if (line !== expectedLine) {
  throw new Error("Line drifted from the pinned entry text.");
}

// The grader mounts the repository read-only, so the entry writes
// only inside the output directory provided by the harness.
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line + "\n", "utf8");
