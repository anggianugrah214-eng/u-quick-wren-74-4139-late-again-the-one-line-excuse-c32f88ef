// u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef entry (Node 22, standard library only).
//
// The funniest single excuse for arriving late, in one sentence under 140
// characters, while still sounding like something a real person would say.
// This program writes that line, and nothing else, to /output/entry.txt,
// where the house judge reads it.
//
// The gate: 1 to 140 characters, one line, not only whitespace; the brief
// adds one sentence.
//
// Draft 1 (CHOSEN): the alarm becomes a negotiating partner and the
// lateness becomes a settlement reached without consulting the boss —
// believable machinery (alarm, negotiation, snooze) with a sharp turn.
//   "My alarm went off, I negotiated with it, and we settled on a later
//   start time without consulting you."
//
// Draft 2 (the bed's protest):
//   "Traffic was fine; my bed staged a protest and held me hostage until
//   the snooze button surrendered."
//
// Draft 3 (the couch mediation):
//   "I left on time, but my couch filed a formal complaint and I had to
//   stay for mediation."
//
// Draft 4 (the scenic tour):
//   "My GPS took me on a scenic tour of my own bad decisions, and here we
//   are."
//
// Draft 5 (on time in spirit):
//   "I was on time in spirit; my body just needed a few extra hours to
//   agree."
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): the alarm went off, a negotiation followed, and the
// settlement — a later start time — was reached without consulting the
// person waiting. It reads like an excuse someone could actually give, and
// the turn is the unauthorised settlement. Verified by running it:
// entry.txt holds exactly this line, 101 code points, one sentence, one
// line, inside the 140-character gate. No personal details anywhere in
// this file.
const LINE =
  "My alarm went off, I negotiated with it, and we settled on a later start time without consulting you.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 140 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 140 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
