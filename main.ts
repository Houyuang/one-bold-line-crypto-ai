// One Bold Line: Crypto and AI Predictions for 2027
// Entry program: writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt) and prints the exact same bytes to stdout.
// Node standard library only. No network calls. Deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "By December 2027, AI agents will make more USDC payments on Base than humans do — the first payment network where machines outnumber people.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
process.stdout.write(ENTRY);
