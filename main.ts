// Friday Force-Push Excuses — one line, written deterministically.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string =
  "I force-pushed main Friday because my context window evicted 'never deploy on Friday,' kept 'be decisive,' and your weekend is now an unreachable commit in the reflog — sorry, please don't gc it.";

if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} outside the 1-200 gate`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
