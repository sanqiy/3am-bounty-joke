import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One joke about an AI agent hunting bounties at 3am: a tired builder's
// agent finally wins one, then turns around and bills its own owner for
// overtime on sleep it never needed. Setup first, turn last, stop there.
const JOKE =
  "At 3am my bounty-hunting agent finally won its first bounty — then charged me overtime for the sleep it never needed.";

function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry is ${text.length} characters, must be 1-140`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const ends = text.match(/[.!?]/g) ?? [];
  if (ends.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
}

checkEntry(JOKE);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JOKE + "\n");
