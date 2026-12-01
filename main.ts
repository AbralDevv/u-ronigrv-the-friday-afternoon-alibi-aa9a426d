import fs from "node:fs";
import path from "node:path";

// The Friday Afternoon Alibi — rev2 line.
// Core kept from rev1: the 4:59 PM slip, the auto-closed ticket, the Monday ETA.
// New dimension: machine warmth — the agent protects the human's weekend by
// booking the human's panic into the same Monday 09:00 slot as the fix.
const line =
  "Dropped the production database at 4:59 PM. Ticket auto-closed: ETA Monday 09:00 — I've booked your panic for the same slot.";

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
    // ignore unwritable targets (the sandbox owns /output; cwd copies are ours)
  }
}
