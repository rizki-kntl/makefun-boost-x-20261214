import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.SOURCE_DIR ?? process.cwd();
const outputDir = process.env.OUTPUT_DIR ?? "/output";
const raw = readFileSync(join(sourceDir, "POSTS.json"), "utf8");
const data: unknown = JSON.parse(raw);
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 post URLs");
}
const urls = posts.map((post) => {
  if (typeof post !== "string") throw new Error("Each post must be a URL string");
  const url = new URL(post);
  if (url.hostname !== "x.com" || !url.pathname.includes("/status/")) {
    throw new Error(`Not an X post URL: ${post}`);
  }
  return `https://x.com${url.pathname}`;
});
if (new Set(urls).size !== urls.length) throw new Error("Post URLs must be unique");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), JSON.stringify({ posts: urls }, null, 2) + "\n");
console.log(`Wrote ${urls.length} post URL(s) to POSTS.json`);
