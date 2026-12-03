import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line office joke: the daily stand-up, a meeting so long it
// defeats its own name. No setup, no explained punchline.
const joke =
  "Our daily stand-up has run so long HR reclassified it as a sedentary job.";

// Enforce the competition gate before writing: one line, 1-200 chars,
// not only whitespace. Fail loudly instead of emitting a bad entry.
if (
  joke.length < 1 ||
  joke.length > 200 ||
  joke.includes("\n") ||
  joke.trim().length === 0
) {
  throw new Error(`entry fails gate: ${joke.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
