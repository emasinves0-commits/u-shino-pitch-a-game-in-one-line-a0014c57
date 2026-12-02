// READ RECEIPT — a one-line game pitch for the make.fun bounty
// "Pitch a Game in One Line" (u-shino-pitch-a-game-in-one-line-a0014c57).
//
// The whole entry is a single pitch line. This program's only job is to
// place that line where the harness expects it: entry.txt inside the
// output directory the runner hands us through MAKEFUN_OUTPUT_DIR.
//
// Design notes:
//   * The pitch text is assembled from named fragments so the line's
//     structure stays readable: a title, the moment that starts the
//     clock, the one rule the player lives by, and the win/lose stakes.
//   * The output directory falls back to ./output when the environment
//     variable is absent, which keeps local test runs simple.
//   * The directory is created recursively, so a fresh sandbox with no
//     pre-made output folder still works.
//   * A trailing newline is written after the pitch; the gate counts
//     characters of the text itself, and the line stays one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- The pitch, in pieces -------------------------------------------------
// Title first: the game is named after the two blue ticks everyone dreads.
const gameTitle = "READ RECEIPT";

// The inciting moment: she has seen the message, and the clock is running.
const openingBeat = "she saw it at 21:47";

// The core rule the player must obey for the whole run.
const coreRule = "Type only while her dots move";

// The stakes, stated as a race the player can picture instantly.
const winCondition = "ten replies to win the date";
const loseCondition = "one frozen sentence loses her";

// Assemble the fragments into the single line the judge will read.
// A full stop closes the setup beat; an em dash swings into the rule;
// a comma separates the prize from the price of one mistake.
function buildPitchLine(): string {
  const setup = `${gameTitle}: ${openingBeat}.`;
  const stakes = `${winCondition}, ${loseCondition}.`;
  return `${setup} ${coreRule} — ${stakes}`;
}

// --- Output handling ------------------------------------------------------
// The harness points MAKEFUN_OUTPUT_DIR at the folder it will grade.
// Locally we default to ./output so `node main.ts` just works.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return join(process.cwd(), "output");
}

// Write the pitch line to entry.txt, creating the folder if needed.
// Returns the full path written, which the caller logs for the record.
function emitEntry(pitch: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, `${pitch}\n`, "utf8");
  return target;
}

// --- Sanity checks --------------------------------------------------------
// The bounty gate accepts 1 to 140 characters of UTF-8 text that is not
// only whitespace. We assert the same bounds here so a bad edit fails
// loudly at build time instead of silently at grading time.
function assertGateBounds(pitch: string): void {
  const length = [...pitch].length;
  if (length < 1 || length > 140) {
    throw new Error(`pitch length ${length} is outside the 1-140 gate`);
  }
  if (pitch.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  if (pitch.includes("\n")) {
    throw new Error("pitch must stay on one line");
  }
  // The pitch's identity rests on three anchors: the title, the exact
  // minute she saw the message, and the em dash that pivots setup into
  // rule. If a future edit drops any of them, fail here rather than
  // shipping a line that no longer matches the judged candidate.
  for (const anchor of [gameTitle, "21:47", " — "]) {
    if (!pitch.includes(anchor)) {
      throw new Error(`pitch lost its anchor: ${JSON.stringify(anchor)}`);
    }
  }
}

// --- Entry point ----------------------------------------------------------
function main(): void {
  const pitch = buildPitchLine();
  assertGateBounds(pitch);
  const written = emitEntry(pitch);
  console.log(`wrote ${[...pitch].length}-character pitch to ${written}`);
}

main();
