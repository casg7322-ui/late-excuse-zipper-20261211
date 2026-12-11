// The Building I Invented — one-line entry, V2.
//
// Mechanism: a helpful gesture backfires in three beats. Picking
// up a dropped tour flag makes twenty tourists follow the
// narrator, politeness turns into a performance, and the
// performance ends with a 20-minute history of a building that
// does not exist. The lie cannot be unsaid, which is why the
// lateness doubles instead of ending.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision pass: the line is assembled from its three beats so
// each beat stays visible in the source — the dropped flag, the
// twenty followers, and the invented history that ends it.
const beatOne = "I picked up a tour guide's dropped flag";
const beatTwo = "twenty tourists followed me";
const beatThree = "I gave them a 20-minute history of a building I invented";

const line = `${beatOne}, ${beatTwo}, and ${beatThree}.`;

// The bounty gate accepts UTF-8 text of 1 to 200 characters on a
// single line. Counting code points keeps the check honest for
// any character the line might contain.
const count = [...line].length;

if (count < 1 || count > 200) {
  throw new Error("Entry line must be between 1 and 200 characters.");
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry line must not contain a line break.");
}

if (line.trim().length !== line.length) {
  throw new Error("Entry line must not carry stray outer spaces.");
}

// The judged text is pinned word for word: flag, twenty
// tourists, 20-minute history, invented building. Any drift
// fails loudly here instead of silently changing the entry.
const pinned =
  "I picked up a tour guide's dropped flag, twenty tourists followed me, and I gave them a 20-minute history of a building I invented.";

if (line !== pinned) {
  throw new Error("Entry line drifted from the pinned V2 text.");
}

// The grading harness mounts the repository read-only, so the
// only write target is the output directory it provides.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
