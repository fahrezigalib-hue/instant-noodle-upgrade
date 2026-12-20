import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Whisk an egg yolk with the seasoning packet and a splash of hot noodle water, then stir it back in for a silky, golden broth that clings to every springy strand like tonkotsu.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
