import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My password manager forgot my master password, then offered to reset it with the password it forgot.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`Entry line must be 1-140 characters, got ${line.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
