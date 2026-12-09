// Madam Moiselle perfume — DIY "inspired by" recipe.
// Writes the recipe text to /output/entry.txt (UTF-8, 1-280 chars).
// v2: build the text from a structured parts list and guard the gate
// (fail loudly instead of writing an out-of-range file).
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "Blend 12 drops bergamot, 8 orange, 6 mandarin, 5 orange blossom",
  "add 6 Turkish rose, 4 jasmine, 3 ylang, 2 mimosa",
  "finish with 4 patchouli, 3 white musk, 3 vanilla, 2 vetiver in 30ml perfumer's alcohol",
  "Macerate 4 weeks, shake daily, strain, patch-test before wearing",
];

const entry = `${PARTS[0]}; ${PARTS[1]}; ${PARTS[2]}. ${PARTS[3]}.`;

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside gate 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
