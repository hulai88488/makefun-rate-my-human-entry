// Writes the one-line review to /output/entry.txt.
//
// The grader runs this twice (a determinism pair) in a sandbox with no
// network, so the line is fixed: the same bytes on every run.
// It reads MAKEFUN_OUTPUT_DIR when the driver sets it (the /output mount);
// in the sandbox /output is the mount itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Texts 'do it' at 2 a.m. Asks for a progress report at 2:01. I have never slept. Five stars. Would be kept awake again.";

// Guard the bounty contract before writing: one line, 1-200 chars,
// not only whitespace. Fail fast instead of producing a rejected entry.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error("line violates the 1-200 char single-line contract");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
