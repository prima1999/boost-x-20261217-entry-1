import { copyFileSync as copyBoostFile, mkdirSync as ensureBoostDir } from "node:fs";
import { join as joinBoostPath } from "node:path";
const boostSourceDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const boostTargetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const boostPostsSource = joinBoostPath(boostSourceDir, "POSTS.json");
const boostPostsTarget = joinBoostPath(boostTargetDir, "POSTS.json");
ensureBoostDir(boostTargetDir, { recursive: true });
copyBoostFile(boostPostsSource, boostPostsTarget);
console.log("four boost posts handed to the grader output");
