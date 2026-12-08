// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes the compact, repeatable formula to /output/entry.txt.
// The formula must stay within the 1-280 character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Hook (0-2s) + caption system + retention beats + tool chain,
// applied beat by beat to "I Let My AI Farm a Testnet While I Slept".
// Single quotes mark the first spoken line; the formula stays <=280 chars.
const FORMULA =
  "0-2s HOOK: 06:00 alarm CU; 'My AI traded overnight\u2014balance moved $X.' " +
  "Loop: win? CAPS: word-by-word, Anton 72 low; $ yellow=proof. " +
  "BEATS: 02:00 buy, 03:30 sell, 05:00 fail; 15s 'it broke'; 24s mistake; " +
  "28s balance+next Q. CapCut+ElevenLabs 1080x1920 30fps. Same alarm/$, new Q.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`wrote ${FORMULA.length} chars to ${join(outDir, "entry.txt")}`);
