// SPDX-License-Identifier: MIT
// phone-dies-at-1-percent — a program whose whole job is to produce one
// funny line about the moment a phone dies at 1% battery.
//
// The line is built from three crafted parts — the setup (the moment),
// the turn (the phone dies mid-text), and the punchline (the truncation
// accidentally says something true) — then checked against the
// competition gate (UTF-8, 1–140 characters, one line, not blank)
// before it is written to /output/entry.txt.
//
// Revision note: the three parts are joined with single spaces and the
// gate counts Unicode code points, so the em-dash and apostrophes in the
// line count as one character each; the output line is unchanged by this
// revision — only the comments above were clarified.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MAX_CHARS = 140;

const SETUP = "My phone died at 1% mid-text,";
const TURN = "so my last words to her were 'I lo'";
const PUNCHLINE = "— which is honestly the most commitment I've ever managed.";

function buildLine(): string {
  // One breath: setup, turn, punchline, no padding before the joke lands.
  return [SETUP, TURN, PUNCHLINE].join(" ");
}

function gate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate failed: entry must be a single line");
  }
  if ([...line].length > GATE_MAX_CHARS) {
    throw new Error(
      `gate failed: entry is ${[...line].length} characters, max ${GATE_MAX_CHARS}`,
    );
  }
}

function main(): void {
  const line = buildLine();
  gate(line);

  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");

  console.log(`wrote ${outPath} (${[...line].length} chars):`);
  console.log(line);
}

main();
