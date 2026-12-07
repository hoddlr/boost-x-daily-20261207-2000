import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? ".");
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "out");

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

const source = readFileSync(sourcePath);
mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, source);

// Confirm the copy is byte-identical before reporting success.
const written = readFileSync(targetPath);
if (!source.equals(written)) {
  throw new Error("POSTS.json copy differs from the source");
}
