// Santa explains the mix-up: an autocorrected wishlist, a lump of coal.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I brought coal. Your wishlist autocorrected to 'cold'.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
