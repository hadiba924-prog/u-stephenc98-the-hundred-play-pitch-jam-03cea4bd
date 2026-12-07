// The Hundred-Play Pitch Jam — entry program.
//
// Writes one original four-line game pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Node 22 standard library only, no dependencies.
// The output is deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH: string = [
  "Name: The House That Keeps Score",
  "Hook: A haunted house rearranges itself around your habits, bricking up your favourite door and hiding a shortcut in the room you always ignore.",
  "Core loop: You wake in the front hall, pick one of three doors, and race the creaking walls to grab the brass key and reach the attic before the lights go out.",
  "Why replay: Every run the house bricks up the door you used most and hides a shortcut in the room you ignored longest, so your best route dies with you and the house always knows your next move before you do.",
].join("\n");

const MAX_CHARS = 800;
const MAX_WORDS = 120;
const EXPECTED_LINES = 4;

function wordCount(text: string): number {
  return text.split(/\s+/).filter((word) => word.length > 0).length;
}

function main(): void {
  const lines: string[] = PITCH.split("\n");
  if (lines.length !== EXPECTED_LINES) {
    throw new Error(`pitch must be exactly ${EXPECTED_LINES} lines, got ${lines.length}`);
  }
  for (const [index, line] of lines.entries()) {
    if (line.trim().length === 0) {
      throw new Error(`pitch line ${index + 1} must not be empty`);
    }
  }
  // The hook (line 2) must be exactly one sentence: a single full stop,
  // at the very end, after its "Hook: " label.
  const hookBody: string = lines[1].replace(/^Hook:\s*/, "");
  if ((hookBody.match(/\./g) ?? []).length !== 1 || !hookBody.endsWith(".")) {
    throw new Error("hook must be exactly one sentence");
  }
  if (PITCH.length < 1 || PITCH.length > MAX_CHARS) {
    throw new Error(`pitch must be 1-${MAX_CHARS} characters, got ${PITCH.length}`);
  }
  if (wordCount(PITCH) > MAX_WORDS) {
    throw new Error(`pitch must be at most ${MAX_WORDS} words, got ${wordCount(PITCH)}`);
  }
  if (PITCH.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  if (PITCH.endsWith("\n")) {
    throw new Error("pitch must not end with a trailing newline");
  }

  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
}

main();
