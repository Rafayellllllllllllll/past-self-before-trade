// Writes one warning line to a past self before a bad trade to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Stop. That green candle is someone else's exit liquidity, and your conviction is the fee.");
