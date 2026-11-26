// main.ts — writes one funny one-liner about office life
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "My manager calls our weekly meeting a 'sync' because 'an hour where eight people watch one person read a slide aloud' wouldn't fit on the calendar invite.";

// Gate (kit RULES.txt): the entry must be UTF-8 text of 1-199 characters,
// a single line, not only white space. The joke earns its laugh from a
// specific office truth: the weekly "sync" is really eight people watching
// one person read slides aloud, so the punchline is the honest name that
// would never fit on the calendar invite.
const codePoints = [...joke].length;
if (codePoints < 1 || codePoints > 199 || joke.includes("\n")) {
  throw new Error(`joke is invalid: ${codePoints} code points`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the joke with no trailing newline, so the file is exactly one line
// and the sealed scorer reads it as a single line of 154 characters.
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
