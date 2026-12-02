import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Thing Your Washing Machine Would Say.
// One line, 182 characters (kit gate 1–280, per competition.yaml +
// RULES.txt — the "199" in the brief is not in the kit at all).
// Written from the machine's point of view: an overworked appliance
// going on strike.
const LINE =
  "You stuff me like a clown car, drown me in detergent, then blame me when your favorite shirt shrinks. I'm not broken — I'm on strike. I just can't leave. One sock per load is my fee.";

// The kit gate caps the text at 280 characters. Enforce it here so a
// future edit can never silently break the entry.
if (LINE.length > 280) {
  throw new Error(`line is ${LINE.length} characters, over the 280 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
