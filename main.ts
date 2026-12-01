// gym-excuse-01-v2 — The Funniest Gym Excuse (make.fun).
//
// The joke: the bar for fitness praise has fallen so low that merely
// standing up earns a trophy. The speaker treats the watch's faith in
// them like a fragile trust they refuse to betray — so the workout is
// cancelled out of loyalty, not laziness. The payoff lands on the
// last four words: "ruin its faith in me".
//
// Why this beats v1: a fresh angle (wearable praise, not an injury),
// one concrete detail (the watch congratulating a stand), a voice a
// real person would actually use, and every word pulling weight in
// a single breath. No stretch, no pop, no icing anything.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Can't make the gym today — my smartwatch just congratulated me for standing up, and I'm not about to ruin its faith in me.";

function checkLine(text: string): number {
  // The gate reads a single UTF-8 line of 1-200 characters. Fail loudly
  // here if the line ever drifts outside those bounds, instead of failing
  // the gate silently after submission.
  const count = Array.from(text).length;
  if (count < 1 || count > 200) {
    throw new Error(`entry must be 1-200 characters, got ${count}`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be exactly one line");
  }
  return count;
}

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return resolve(fromEnv);
  }
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

const chars = checkLine(LINE);
const dir = outputDirectory();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, { encoding: "utf8" });
console.log(`wrote entry.txt (${chars} chars, 1 line, no trailing newline)`);
