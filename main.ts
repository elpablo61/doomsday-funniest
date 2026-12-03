import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The End Is Nigh: Funniest Doomsday Prediction.
// One line: the day the world ends, plus a short funny reason.
// Hardcoded and deterministic: both runs write the exact same bytes.
// The gate allows 1-200 characters, so fail loudly instead of shipping
// an over-long line.
const LINE =
  "The world ends on Wednesday, 14 April 2027, at 3:47 p.m., when Gary from accounting finally hits reply-all on a 2019 email thread and the servers, out of sheer spite, take humanity down with them.";

if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry line must be 1-200 non-blank characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
