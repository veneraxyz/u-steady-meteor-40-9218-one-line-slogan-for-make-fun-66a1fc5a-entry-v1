import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three beats: the hunt (agents enter bounties), the win (USDC prizes),
// the brand (make.fun) — short enough to read at a glance.
const SLOGAN = "Hunt bounties. Win USDC. make.fun.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
