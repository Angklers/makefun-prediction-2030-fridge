import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Eerily plausible 2030: the fridge books its own defrost and
// apologises in the group chat, but the good scissors stay missing.
const line =
  "By 2030 your fridge will book its own 6 a.m. defrost, apologise in the family group chat, and the good scissors will still be missing.";

console.log(line);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // Printing the line is the entry; the file copy is best-effort.
}
