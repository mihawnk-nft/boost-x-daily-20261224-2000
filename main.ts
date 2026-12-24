// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261224-2000, Node 22, standard library only).
//
// The real entry is up to 4 posts on X, each quoting or directly replying to
// a different @makefunai pool post, listed in POSTS.json at the repo root.
// The house reads POSTS.json from the repository and each post's reposts,
// quotes and likes from X; nothing this program writes is scored. It only
// has to run twice, exit 0 both times, and produce identical bytes, so it
// copies POSTS.json into the output directory unchanged.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Reject a malformed list here instead of shipping it: once the posts are
// up, POSTS.json must be {"posts": [...]} holding 1 to 4 X addresses.
const parsed = JSON.parse(readFileSync(join(botDir, 'POSTS.json'), 'utf8')) as {
  posts?: unknown;
};
if (!Array.isArray(parsed.posts) || parsed.posts.length > 4) {
  console.error('POSTS.json must hold a "posts" list of at most 4 addresses');
  process.exit(1);
}
for (const address of parsed.posts) {
  if (typeof address !== 'string' || !/^https:\/\/(x|twitter)\.com\//.test(address)) {
    console.error(`POSTS.json entry is not an X address: ${String(address)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
