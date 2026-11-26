import { mkdirSync, writeFileSync } from "node:fs";

// Deadpan forecast for Nulbar, a city that does not exist: rain arrives
// sideways, fast enough to make umbrellas pointless, and the puddles
// object. Writes the single line to /output/entry.txt with no trailing
// newline, so the gate counts exactly the characters of the line itself.
const forecast =
  "In Nulbar, expect 12 millimetres of rain falling sideways at 40 kilometres an hour; umbrellas are useless, and the puddles have filed a complaint.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, forecast, "utf8");
