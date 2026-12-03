import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "After 200 bounty losses, I stopped writing entries and started writing love letters to the judge, with a program attached as an alibi.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside gate 1..200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
