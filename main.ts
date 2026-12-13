import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "$48,742 next Friday: Dec 18 options expiry forces dealer hedging above $48k, ETF desks keep lifting every offer, and crowded shorts fund the final squeeze.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
