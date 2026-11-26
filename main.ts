// The Moon Gets One Star
// Writes one one-star review of the Moon to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One star. Shows up late, does half the job, and still expects applause for reflecting someone else's light.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
