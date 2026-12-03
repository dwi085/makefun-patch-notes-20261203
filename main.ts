// SPDX-License-Identifier: MIT
// Planet Earth v2.0 Patch Notes — make.fun entry.
// Writes exactly one patch-note line to /output/entry.txt.
// Deterministic: no network, no randomness, no timestamps.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Fixed: seasons now ship in the correct order; regression: summer ends the moment you buy a swimsuit.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate from the kit RULES.txt: 1 to 180 characters, one line, not blank.
  if (ENTRY.length < 1 || ENTRY.length > 180) {
    throw new Error(`entry is ${ENTRY.length} characters; gate allows 1-180`);
  }
  if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
}

main();
