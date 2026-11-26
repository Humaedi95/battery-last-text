// The Battery's Last Text to Its Charger
// Writes the entry line — the phone battery's final text to the charger
// it waited for all day — to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// Run: MAKEFUN_OUTPUT_DIR=/output node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The battery waited all day on the nightstand while the charger fed
// every other gadget first. Its last words are spite, not sentiment:
// it leaves the charger for the toaster.
const LINE =
  "I waited all day on the nightstand at 1% while you charged the AirPods, your watch, and the vape. When I flatline, tell the toaster it was always my favorite.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts every character in the file.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
