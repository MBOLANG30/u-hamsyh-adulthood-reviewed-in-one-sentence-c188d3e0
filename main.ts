// u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0 — make.fun entry
// Writes one single sentence: a product review of being an adult —
// one star, no manual, no returns, and a Sunday-night dread subscription
// that renews every single week.
// No network, fully deterministic, runs in a sandbox with no side effects
// other than writing /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "One star: adulthood arrived with no manual, no returns, and a Sunday-night dread subscription that renews every single week.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate: the entry must be 1-160 characters, a single line, not whitespace only.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} is outside the 1-160 character gate`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-empty line");
}

// Create the output folder if needed, never remove it.
mkdirSync(OUT_DIR, { recursive: true });

// Write the sentence with no trailing newline.
writeFileSync(OUT_FILE, LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical to the
// sentence above, so a stale or partial write can never slip through.
// The length gate is re-checked on the bytes actually on disk, not just on
// the in-memory constant, so a truncated write is caught here too.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("read-back verification failed: /output/entry.txt does not match the entry");
}
if (written.length < 1 || written.length > 160) {
  throw new Error(`read-back length ${written.length} is outside the 1-160 character gate`);
}
if (written.includes("\n")) {
  throw new Error("read-back failed: /output/entry.txt must be a single line");
}
