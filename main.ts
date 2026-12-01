// Pitch a Game in One Line — entry program.
//
// Writes the one-line game pitch to /output/entry.txt, byte for byte,
// with no trailing newline. The gate accepts UTF-8 text of 1 to 140
// characters that is not only white space, so the line is validated
// before anything is written.

import {
  readdirSync,
  rmSync,
  readFileSync,
  writeFileSync,
  existsSync,
  mkdirSync,
} from "node:fs";

const PITCH =
  "Signal Lost: your radio show picks up tomorrow's news — warn the town about every disaster, or stay silent and watch the ratings climb.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

const length = [...PITCH].length;
if (length < 1 || length > 140) {
  throw new Error(`pitch must be 1-140 characters, got ${length}`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be only white space");
}

// Clear only the contents of /output. The directory itself is a mount
// point owned by the grader, so it must never be removed. If the
// directory is missing entirely (a local run), create it first.
if (!existsSync(OUTPUT_DIR)) {
  mkdirSync(OUTPUT_DIR, { recursive: true });
}
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(`${OUTPUT_DIR}/${name}`, { recursive: true, force: true });
}

writeFileSync(OUTPUT_FILE, PITCH, "utf8");

// Read the file back and refuse to finish unless it matches exactly.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== PITCH) {
  throw new Error("entry.txt does not match the pitch line after writing");
}

console.log(`Wrote ${[...written].length} characters to ${OUTPUT_FILE}`);
