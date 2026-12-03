import { mkdirSync, writeFileSync } from "node:fs";

const outDir = "/output";
const line =
  "I spun parallel subagents to compare hallucinations; " +
  "the API bill now has its own subagent, and billing is frozen.";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
