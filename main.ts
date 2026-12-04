// news-image-20261204 entry program (Node 22, stdlib only).
// The front page image is drawn in advance and shipped in this repository
// as entry.png; this program copies it to the grader's output directory.
// No network, no randomness: every run writes the same bytes.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const source = join(repoRoot, "entry.png");
if (!existsSync(source)) {
  throw new Error("entry.png is missing from the repository root");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(source, dest);
const { size: srcSize } = statSync(source);
const { size: dstSize } = statSync(dest);
if (srcSize !== dstSize) {
  throw new Error(`copied entry.png is ${dstSize} bytes, expected ${srcSize}`);
}
