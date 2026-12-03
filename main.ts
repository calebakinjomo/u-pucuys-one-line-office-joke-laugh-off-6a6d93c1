import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line office joke: the daily stand-up, a meeting so long it
// defeats its own name. No setup, no explained punchline.
const joke =
  "Our daily stand-up has run so long HR reclassified it as a sedentary job.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
