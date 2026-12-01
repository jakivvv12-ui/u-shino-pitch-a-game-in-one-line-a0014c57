import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch =
  "Glasshouse Heist: play the getaway elevator, ferry thieves between floors, stash loot in shafts, and never stop where cameras stare.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
