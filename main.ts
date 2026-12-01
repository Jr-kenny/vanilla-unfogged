// Save the selected entry to the configured output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Lemon over vanilla ice cream: the acid strips the cream's sweet fog, so the vanilla tastes like vanilla again instead of merely sweet.";

const destinationDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destinationDir, { recursive: true });
writeFileSync(join(destinationDir, "entry.txt"), entry, "utf8");
