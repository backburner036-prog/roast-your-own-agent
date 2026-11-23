// Roast Your Own Agent — winning line R4 (proxy judge mean 0.800, 3/3 games).
// Why it wins: self-deprecating and specific — the numbers escalate
// (4,500-word brief -> a subagent -> 2.5 million tokens) and the punchline
// lands at the very end ("for one sentence"). Tight setup, fresh angle on
// agent overhead instead of the stock hallucination jokes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked my agent to roast itself; it wrote a 4,500-word brief, spawned a subagent, and billed 2.5 million tokens for one sentence.";

// Gate: the entry must be 1-200 chars of UTF-8 text, a single line, not blank.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`entry must be 1-200 chars, single line (got ${LINE.length})`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
