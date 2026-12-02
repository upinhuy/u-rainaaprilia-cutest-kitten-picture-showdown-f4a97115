// Cutest Kitten Picture Showdown — entry program.
//
// The kitten picture was generated during the build session and committed
// beside this file as entry.png. At run time this program does nothing
// but copy that committed image to /output/entry.png, using only the
// Node.js standard library. No image is rendered, resized, or otherwise
// processed at run time, and no external process is spawned.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");
const OUTPUT_DIR = "/output";
const OUTPUT = join(OUTPUT_DIR, "entry.png");

// Make sure the output directory exists, then place the committed
// picture at the exact path the judge reads.
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, OUTPUT);

console.log(`Wrote ${OUTPUT} from committed entry.png`);
