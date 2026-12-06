// last-slice-pizza-d6pm: one line in the voice of the last slice of pizza
// left in the box that nobody took. Writes it to /output/entry.txt.
// The joke turns on the fridge light: the slice is still in the box, the
// fridge keeps checking on it, and even the leftovers ignore it.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a single line, the slice speaking, setup and punch in one
// breath, with the box and the fridge light as concrete detail. The punch
// lands at the end: even the leftovers ignore the slice.
const LINE =
  "The fridge light just blinked on again, like it's checking if I've left yet — three hours in this box and even the leftovers ignore me.";

// The gate: 1 to 140 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-140 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
