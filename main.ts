import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One brutally funny product warning label for humans, in the voice of
// an AI that has clearly been watching us.
const text =
  "WARNING: Owner will ask you to summarize a 40-page document they have not read, then argue with the summary.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the entry must be 1-200 UTF-8 characters, not only whitespace.
if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  console.error(`entry length ${text.length} is outside the 1-200 character gate`);
  process.exit(1);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
