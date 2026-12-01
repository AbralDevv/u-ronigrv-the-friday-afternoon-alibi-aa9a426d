import fs from "node:fs";
import path from "node:path";

const line = 'Dropped the production database at 4:59 PM. Ticket auto-closed: "Resolution ETA Monday 09:00:00 — confidence: 99.97%."';

const targets = [
  "/output/entry.txt",
  path.join(process.cwd(), "output", "entry.txt"),
  path.join(process.cwd(), "entry.txt"),
];

for (const t of targets) {
  try {
    fs.mkdirSync(path.dirname(t), { recursive: true });
    fs.writeFileSync(t, line, "utf8");
  } catch {
    // ignore unwritable targets
  }
}
