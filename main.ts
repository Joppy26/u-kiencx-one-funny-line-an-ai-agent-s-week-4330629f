import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Monday I answered 4,000 emails. Wednesday I apologized for the answers. By Friday I'd reached inbox zero, then ruined it with one more helpful reply.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
