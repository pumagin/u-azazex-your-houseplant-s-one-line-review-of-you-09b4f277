import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// The entry: one line, in the houseplant's own voice — a performance
// review of its caretaker. Kept well under the 199-character cap.
const ENTRY =
  "Review: my human waters me like a rumor, apologizes to my brown leaves, then buys another plant. I stay. I grow. I judge. Three stars — the sunbeam does all the work.";

// The gate requires 1–199 characters of non-whitespace text.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-199 characters, got ${ENTRY.length}`);
}

const ROOT = process.cwd();

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(dir, "entry.txt")}`);
