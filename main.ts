// Entrypoint for the Nine Seconds make.fun entry.
//
// The graded artifact of this bounty lives on X (the video post named in
// POST.json); this program is only the delivery step. When the grader runs
// it, it takes the POST.json sitting next to this file and places a copy in
// the output folder, which is where the gate looks for it.
//
// The two folders come from the environment so the same file works inside
// the grading container and on a plain checkout:
//   MAKEFUN_BOT_DIR     folder holding POST.json   (default: /bot)
//   MAKEFUN_OUTPUT_DIR  folder that receives it    (default: /output)
//
// Local dry run from the repo root:
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./out node main.ts
//
// Needs Node 22 or newer and nothing beyond the standard library.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const POST_FILE = "POST.json";

function sourceDir(): string {
  return process.env.MAKEFUN_BOT_DIR ?? "/bot";
}

function targetDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Resolve both folders once, up front, so the copy and any failure
// message below are always talking about the same pair of paths.
const fromPath = join(sourceDir(), POST_FILE);
const toPath = join(targetDir(), POST_FILE);

function handOver(): void {
  mkdirSync(targetDir(), { recursive: true });
  copyFileSync(fromPath, toPath);
}

try {
  handOver();
} catch (err) {
  const detail = err instanceof Error ? err.message : String(err);
  console.error(`Could not deliver ${fromPath} to ${toPath}: ${detail}`);
  process.exit(1);
}
