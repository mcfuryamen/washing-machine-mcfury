// The Funniest Thing Your Washing Machine Would Say — v2 entry.
// A washing machine that is fed up with being treated like a microwave.
// Writes the one funny line to /output/entry.txt. Deterministic output:
// the same fixed string on every run, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My spin cycle hits 1,200 RPM and you still open the lid mid-spin like I'm a microwave. I am not a microwave. I am a centrifuge with abandonment issues.";

// The competition gate allows 1 to 280 characters. Fail loudly if a
// future edit ever pushes the line past the limit.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(
    `entry line must be 1-280 characters, got ${LINE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);

// v2: Mika judged this centrifuge line stronger than the v1 strike line (margin 2 pairwise) — submitted before final round 3, 22:40 WIB 2 Des 2026.
