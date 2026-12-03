// Bitcoin Prediction Price Tomorrow — entry program.
// Writes one short Bitcoin price forecast for the close of Sunday, Dec 6 2026
// (the day after entries close, Sat Dec 5 15:20 WAT) to /output/entry.txt.
// Deterministic, self-contained, no network. Gate: UTF-8 text, 1–280 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes Sunday, Dec 6 at $54,500. Today's 11% crash to $52,900 " +
  "— RSI 26.8 oversold after the NSA quantum warning — buyers stepped in " +
  "at $52,700 for a bounce. Resistance at $55,700 caps it; Dec 9 Fed-hike " +
  "fear keeps buyers cautious. Wrong if a day closes below $50,800.";

const MAX_CHARS = 280;

function main(): void {
  // Gate self-check before writing: 1–280 chars, not only whitespace, UTF-8.
  // Forecast date: close of Sun Dec 6 2026, the day after entries close
  // (Sat Dec 5 15:20 WAT). Price grounded in Dec 3 market data: BTC ~$52,900
  // after an 11% crash, RSI 26.8 oversold, buyers at the $52,700 low,
  // resistance $55,700, Fed decision Dec 9.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} chars, outside the 1–280 gate`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (!/\$\d[\d,]*/.test(ENTRY)) {
    throw new Error("entry has no definite USD price call");
  }
  // UTF-8 round-trip: the text must survive encode/decode byte for byte.
  if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
    throw new Error("entry is not clean UTF-8 text");
  }
  const outDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${chars} chars)`);
}

main();
