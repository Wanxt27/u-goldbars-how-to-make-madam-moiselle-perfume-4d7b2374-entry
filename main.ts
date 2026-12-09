// Madam Moiselle perfume — DIY "inspired by" recipe.
// Writes the recipe text to /output/entry.txt (UTF-8, 1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const TOP = "12 drops bergamot, 8 orange, 6 mandarin, 5 orange blossom";
const HEART = "6 Turkish rose, 4 jasmine, 3 ylang, 2 mimosa";
const BASE = "4 patchouli, 3 white musk, 3 vanilla, 2 vetiver";

const entry =
  `Blend ${TOP}; add ${HEART}; ` +
  `finish with ${BASE} in 30ml perfumer's alcohol. ` +
  `Macerate 4 weeks, shake daily, strain, patch-test before wearing.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
