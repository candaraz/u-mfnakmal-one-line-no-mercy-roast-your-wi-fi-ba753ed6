// One Line, No Mercy: Roast Your Wi-Fi
// Writes a single 180-char-max roast of the entrant's own Wi-Fi
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default "/output").

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = "My Wi-Fi has full bars, no connection, and the confidence of a man who just lied on his CV.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
