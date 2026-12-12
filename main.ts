// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261211-2000).
//
// The entry itself is four quote posts by @chipuy on X. This program only
// hands their addresses to the house: it reads POSTS.json from the
// repository, checks it names one to four post addresses, and writes the
// same file, byte for byte, into the output directory.
//
// Node 22, standard library only. No network, no clock, no files outside
// the repository and the output directory. Run locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw);

if (!data || typeof data !== "object" || !Array.isArray(data.posts)) {
  throw new Error("POSTS.json must be an object with a posts array");
}
if (data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must name 1 to 4 posts");
}
const postAddress = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
for (const post of data.posts) {
  if (typeof post !== "string" || post.trim() !== post || !postAddress.test(post)) {
    throw new Error("every entry in POSTS.json must be a post address");
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
