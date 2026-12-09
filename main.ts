// Madam Moiselle perfume — DIY "inspired by" recipe.
// Writes the recipe text to /output/entry.txt (UTF-8, 1-280 chars).
// v3: named output path, explicit UTF-8 round-trip check and a
// non-whitespace gate, so a bad build fails loudly before writing.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const MAX_CHARS = 280;

const PARTS = [
  "Blend 12 drops bergamot, 8 orange, 6 mandarin, 5 orange blossom",
  "add 6 Turkish rose, 4 jasmine, 3 ylang, 2 mimosa",
  "finish with 4 patchouli, 3 white musk, 3 vanilla, 2 vetiver in 30ml perfumer's alcohol",
  "Macerate 4 weeks, shake daily, strain, patch-test before wearing",
];

const entry = `${PARTS[0]}; ${PARTS[1]}; ${PARTS[2]}. ${PARTS[3]}.`;

if (entry.length < 1 || entry.length > MAX_CHARS) {
  throw new Error(`entry length ${entry.length} outside gate 1-${MAX_CHARS}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (Buffer.from(entry, "utf8").toString("utf8") !== entry) {
  throw new Error("entry is not valid UTF-8");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${OUT_FILE}`);
