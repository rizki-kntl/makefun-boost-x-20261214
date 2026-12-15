import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.SOURCE_DIR ?? process.cwd();
const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log("POSTS.json copied to output");
