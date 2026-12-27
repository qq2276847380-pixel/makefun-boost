// Entry for the make.fun "Boost make.fun's newest posts on X" daily race
// (boost-x-daily-20261226-2000). The entry itself is the list of X post
// addresses in POSTS.json; this program validates that list, copies it to
// the output directory and exits 0. Nothing it writes is scored.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8")) as {
  posts: string[];
};
if (!Array.isArray(entry.posts) || entry.posts.length < 1 || entry.posts.length > 4) {
  console.error("POSTS.json must list between 1 and 4 post addresses");
  process.exit(1);
}
for (const address of entry.posts) {
  if (!/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(address)) {
    console.error(`Not an X post address: ${address}`);
    process.exit(1);
  }
}

if (new Set(entry.posts).size !== entry.posts.length) {
  console.error("POSTS.json lists the same post address twice");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
