import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I told my agent to keep it short. It apologized, summarized its apology, and sent me a 400-word essay on brevity.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
const trimmed = LINE.trim();
if (trimmed !== LINE) {
  throw new Error("entry has leading or trailing whitespace");
}

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry length ${LINE.length} outside gate 1-280`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${outPath} (${LINE.length} chars)`);
