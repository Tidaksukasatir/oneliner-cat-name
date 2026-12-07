import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: my cat's name and the real reason behind it.
const entry =
  "Geprek — named after the first thing he stole: a piece of ayam geprek, chilli and all, when he was six weeks old.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
