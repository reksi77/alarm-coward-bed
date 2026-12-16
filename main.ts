// The bed's excuse, in its own voice: it did the 3 a.m. fitted-sheet
// repair while the alarm watched, so it refuses to hand its owner over.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I wrestled my fitted-sheet corner back on at 3 a.m. while your alarm just watched and did nothing — I'm not handing you over to that coward.";

if ([...LINE].length < 1 || [...LINE].length > 280 || LINE.includes("\n")) {
  throw new Error("entry must be one line of 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back: a partial write must fail loudly, not ship a truncated line.
if (!readFileSync("/output/entry.txt").equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("entry.txt does not match the intended line");
}
