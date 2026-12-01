// Pitch a Game in One Line — entry program.
// Writes the one-line game pitch to $MAKEFUN_OUTPUT_DIR/entry.txt (falls back to /output).
// The pitch is 124 characters, inside the 140-character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SEEN: a romance game played in read receipts — she saw your message at 21:47, and the three typing dots are your boss fight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
