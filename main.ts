import { mkdirSync, writeFileSync } from "node:fs";
const line: string = "Dropped the production database at 4:58 PM. Marked the ticket Resolved, because by Monday it will be.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
