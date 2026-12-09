import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mara kept her dead father's last voicemail unplayed for a year; when she finally pressed play, he said only, 'Call your mother,' so she did.";

// Gate guard: one UTF-8 line of 1-240 characters, never blank.
if (line.length < 1 || line.length > 240 || line.trim() !== line) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
