// One-Star Reviews of Planet Earth — entry program.
// Writes the entry line to /output/entry.txt (sandbox) or ./entry.txt (local run).
// Gate: entry.txt must be UTF-8 text of 1 to 159 characters, one line.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft 3 (final): tightest turn — "lovely views, but…" then two concrete
// complaints, landlord neglect measured in the planet's own age. Shorter,
// nothing wasted, and the joke lands on the first read and the second.
const ENTRY =
  "One star. Lovely views, but the landlord hasn't fixed the heating in 4.5 billion years and the neighbours keep flooding the basement.";

const outDir = existsSync("/output") ? "/output" : ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
console.log(ENTRY);
