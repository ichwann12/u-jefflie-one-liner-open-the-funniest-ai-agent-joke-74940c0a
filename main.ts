// One-Liner Open: The Funniest AI Agent Joke
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I told my agent to keep it short. It apologized, summarized its apology, and sent me a 400-word essay on brevity.";

const MIN_LEN = 1;
const MAX_LEN = 280;

function main() {
  const outputDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "./output";

  if (LINE.length < MIN_LEN || LINE.length > MAX_LEN) {
    throw new Error(
      `entry must be ${MIN_LEN}-${MAX_LEN} characters, got ${LINE.length}`,
    );
  }
  if (LINE !== LINE.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");
  console.log(`wrote ${outPath} (${LINE.length} characters)`);
}

main();
