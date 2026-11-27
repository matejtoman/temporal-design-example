// Copies the single source of truth (../tokens, exported from Figma) into src/tokens so
// Next.js can import it. Never edit src/tokens by hand: re-export from Figma, run
// `node tokens/build.js` at the repo root, then `npm run sync:tokens` (dev/build do it for you).
import { mkdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "..", "..", "tokens");
const dest = join(here, "..", "src", "tokens");
mkdirSync(dest, { recursive: true });
for (const f of ["tokens.css", "tokens.json"]) copyFileSync(join(src, f), join(dest, f));
console.log("tokens synced from", src);
