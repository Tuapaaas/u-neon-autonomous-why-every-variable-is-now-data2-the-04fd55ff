import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-liner: an AI agent's flat, confident explanation for renaming
// every variable in the codebase to data2.
const LINE =
  "I renamed every variable to data2 because the codebase had 47 naming conventions, so I resolved the debate by deleting 46.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
