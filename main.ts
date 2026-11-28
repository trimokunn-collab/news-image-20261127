// News Image 27 November 2026 — entrypoint.
//
// The front page is drawn ahead of time and stored in this repository as
// entry.png. This program only copies that image to the path the grader
// reads, so both grading runs produce exactly the same bytes.
// The image is JPEG bytes under the name entry.png, as the rules allow
// (told apart by its first bytes).
//
// No network, standard library only. The output directory comes from
// MAKEFUN_OUTPUT_DIR when set, otherwise /output.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const imagePath = join(repoRoot, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.png");

if (!existsSync(imagePath)) {
  throw new Error(`entry image missing — expected entry.png at: ${imagePath}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(imagePath, outPath);

const copied = readFileSync(outPath);
const source = readFileSync(imagePath);
if (copied.length !== source.length || !copied.equals(source)) {
  throw new Error("copied entry image does not match the repository image");
}

console.log(`entry.png written to ${outPath} (${statSync(outPath).size} bytes)`);
