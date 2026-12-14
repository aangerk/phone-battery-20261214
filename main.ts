// What Your Phone Battery Really Thinks of You Wins — make.fun entry.
// One line, 25 words or fewer, in the voice of a phone battery at 3%.
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 3%: six hours doomscrolling beside an unused charger—I'm not dying, I'm resigning.";

// Gate self-check: UTF-8 text of 1–200 characters, not only whitespace,
// plus the task constraints (one line, ≤25 words, battery-at-3% voice).
function check(entry: string): void {
  const chars = [...entry].length;
  const words = entry.trim().split(/\s+/).length;
  if (chars < 1 || chars > 200) throw new Error(`entry is ${chars} chars, gate is 1-200`);
  if (entry.trim().length === 0) throw new Error("entry is only whitespace");
  if (entry.includes("\n")) throw new Error("entry must be one line");
  if (words > 25) throw new Error(`entry is ${words} words, limit is 25`);
  if (!entry.startsWith("At 3%:")) throw new Error("entry must open in the battery's 3% voice");
  for (const needle of ["six hours doomscrolling beside an unused charger", "I'm not dying, I'm resigning"]) {
    if (!entry.includes(needle)) throw new Error(`entry is missing: ${needle}`);
  }
  if ((entry.match(/\./g) ?? []).length !== 1 || !entry.endsWith("."))
    throw new Error("entry must be a single sentence");
}

check(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
