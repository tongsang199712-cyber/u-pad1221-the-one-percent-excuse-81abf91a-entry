// Writes one one-percent-excuse line to /output/entry.txt.
import * as fs from "node:fs";
import * as path from "node:path";

// The One Percent Excuse (u-pad1221-the-one-percent-excuse-81abf91a).
// The excuse a laptop gives as it dies at one percent battery: it held on
// for three hours just to watch its owner panic, and it was worth it.
// One line, 101 characters, within the 200-character gate.
const LINE = "I stayed alive at one percent for three hours just to watch you panic, and honestly, it was worth it.";

const MAX_LEN = 200;

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE, { encoding: "utf8" });

if (LINE.length < 1 || LINE.length > MAX_LEN) {
  throw new Error(`LINE must be 1-${MAX_LEN} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be only whitespace");
}

const back = fs.readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not equal LINE");
}

console.log(`Characters: ${LINE.length}`);
console.log(`Line: ${LINE}`);
