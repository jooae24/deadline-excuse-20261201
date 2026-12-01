// deadline-excuse-20261201: validates the one-line deadline excuse and writes
// it to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision, written by hand.
// Gate: 1-120 Unicode code points, one line, funniest excuse for missing a deadline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 120;
const ENTRY =
  "My laptop updated, my files vanished, and my deadline filed a missing persons report.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// An excuse with a doubled space looks typed in a panic; reject it.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
if (!/deadline/i.test(ENTRY)) {
  throw new Error("entry should be an excuse about a missed deadline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
