// One Line, No Mercy: Roast Your Wi-Fi — v2
// Writes a single brutal roast of the entrant's own Wi-Fi to
// $MAKEFUN_OUTPUT_DIR/entry.txt (must be 1-180 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "My Wi-Fi drops every time my boss asks me a question, like it signed an NDA against my career.";

// The gate refuses anything outside 1-180 chars, so fail loudly here.
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 180) {
  throw new Error(`ENTRY_TEXT is ${ENTRY_TEXT.length} chars, must be 1-180.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
