import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const pitch =
  "THE CARTOGRAPHER'S LIE: Draw the map your party trusts—invent a shortcut and it turns real; hide a lie and it becomes a monster.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
