import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "You work from home, yet somehow I'm the one doing all the staring out the window.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Write the entry line as explicit UTF-8 text, one line, no extra content.
function writeEntry(): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", { encoding: "utf8" });
}

writeEntry();
console.log(ENTRY);
