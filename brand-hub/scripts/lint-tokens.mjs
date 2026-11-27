// Token-only rule (like Lovable's CI): fail on raw colors outside tokens/.
// Colors must come from tokens/tokens.css (CSS variables) or tokens/tokens.json (code).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const SCAN = ["src", "scripts", "next.config.mjs"];
const EXT = new Set([".ts", ".tsx", ".js", ".mjs", ".css", ".json", ".md", ".html"]);
const SKIP_DIRS = new Set(["node_modules", ".next", "out", "tokens"]);
// #rgb, #rgba, #rrggbb, #rrggbbaa (not part of a longer word, not an HTML entity like &#123;)
const HEX = /(?<![&\w])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g;
const FUNC = /\b(?:rgba?|hsla?)\(\s*\d/g;

const files = [];
function walk(p) {
  const s = statSync(p);
  if (s.isDirectory()) {
    if (SKIP_DIRS.has(p.split("/").pop())) return;
    for (const f of readdirSync(p)) walk(join(p, f));
  } else if (EXT.has(extname(p)) && !p.endsWith("lint-tokens.mjs")) files.push(p);
}
for (const s of SCAN) walk(join(root, s));

const problems = [];
for (const f of files) {
  readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    for (const re of [HEX, FUNC]) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(line))) problems.push(`${relative(root, f)}:${i + 1}  ${m[0]}  →  use a token (var(--color-…) or tokens.json)`);
    }
  });
}
if (problems.length) {
  console.error(`lint:tokens found ${problems.length} raw color value(s) outside tokens/:\n` + problems.join("\n"));
  process.exit(1);
}
console.log(`lint:tokens OK: ${files.length} files, no raw colors outside tokens/.`);
