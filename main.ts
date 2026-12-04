import { mkdirSync, writeFileSync } from "node:fs";

// One line, one joke: the inner voice as a nature-documentary narrator.
const line =
  "I tried meditating, but my inner voice narrated the whole thing like a nature documentary about a man doing nothing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
