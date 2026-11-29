// Encode Figma screenshots for the Brand Hub at 1x and 2x (retina).
//
// 1. Export each node below from Figma file GnCOLptVmEvva3lS6BU3rT as PNG, at least `w2` px wide
//    (Figma MCP `download_assets` with defaultFormat "png" and defaultScale = w2 / node width,
//    or `exportAsync({ format: 'PNG', constraint: { type: 'WIDTH', value: w2 } })`).
//    Save it as <masters>/<name>.png (templates in <masters>/templates/<id>.png).
// 2. Run: node scripts/figma-images.mjs <masters-dir> [name ...]
//    With names (for example `comp-buttons EV-01`), only those images are re-encoded and the other
//    entries in figma-images.json are kept, so <masters-dir> needs just those PNGs.
//
// Output: public/figma/<name>.webp (1x) and <name>@2x.webp (2x), plus src/data/figma-images.json
// with the 1x size of every image, so <FigmaFigure> can set width/height and srcset.
//
// w2 = 2 x the widest CSS width the image is shown at:
//   full content width (1120 px) -> 2240, half-width grid cell (max ~700 px) -> 1400,
//   template thumbnails (max ~480 px on the longest edge) -> 960 on the longest edge.
// q: "ui" = text-heavy specimens on flat grounds (WebP q90), "photo" = compositions, content blocks
// and imagery with starfield or grain (WebP q82). Grain is expensive at q90 and text stays sharp at q82 2x.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const QUALITY = { ui: 90, photo: 82 };

// name: [Figma node, w2, kind]
const IMAGES = {
  "comp-buttons": ["12:1603", 2240, "ui"],
  "foundations-ziggy": ["127:10171", 2240, "photo"],
  "gfx-reference": ["113:5226", 2240, "photo"],
  "gfx-reference-kv": ["113:5708", 2240, "photo"],
  "comp-code-snippets": ["113:1406", 2240, "ui"],
  "comp-code-snippets-applied": ["113:5419", 2240, "photo"],
  "comp-tags": ["12:1641", 2240, "ui"],
  "comp-cards": ["12:2280", 2240, "ui"],
  "comp-stats-quotes": ["12:2348", 2240, "ui"],
  "comp-nav-footer": ["12:2925", 2240, "ui"],
  "comp-light-preview": ["12:4249", 2240, "ui"],
  "comp-logo": ["16:3253", 2240, "ui"],
  "block-hero-dark": ["12:6378", 2240, "photo"],
  "block-hero-light": ["12:6568", 2240, "photo"],
  "block-feature-grid": ["12:6769", 2240, "photo"],
  "block-logo-bar": ["12:7709", 2240, "photo"],
  "block-testimonial": ["12:7850", 2240, "photo"],
  "block-stats": ["12:8009", 2240, "photo"],
  "block-cta-lime": ["16:13765", 2240, "photo"],
  "block-blog-cards": ["12:10131", 2240, "photo"],
  "block-footer": ["12:10342", 2240, "photo"],
  "block-hero-mobile": ["16:14770", 780, "photo"],
  "gfx-patterns": ["12:1824", 2240, "ui"],
  "gfx-shapes": ["12:2545", 2240, "ui"],
  "gfx-frames": ["12:4744", 2240, "ui"],
  "gfx-dividers-icons": ["12:4803", 2240, "ui"],
  "gfx-atmosphere": ["39:2633", 2240, "photo"],
  "gfx-starfields": ["171:2219", 2240, "photo"],
  "gfx-usage-dark": ["12:5738", 1400, "photo"],
  "gfx-usage-light": ["12:5839", 1400, "photo"],
  "grid-node-field": ["39:3206", 2240, "ui"],
  "grids-overview": ["12:11781", 2240, "ui"],
  "grids-components": ["12:4652", 2240, "ui"],
  "grids-options": ["173:437", 2240, "ui"],
  "imagery": ["74:6346", 2240, "photo"],
  "linkedin-cover-test": ["33:2452", 2240, "photo"],
  "collage-analysis": ["12:1682", 2240, "ui"],
  "collage-kit": ["12:5428", 2240, "photo"],
  "collage-c01-event": ["74:2684", 1400, "photo"],
  "collage-c02-social": ["74:6155", 1400, "photo"],
  "collage-c03-hero": ["74:2758", 1400, "photo"],
  "collage-c04-blog": ["74:6212", 1400, "photo"],
  "collage-c05-poster": ["74:6277", 1400, "photo"],
};
// Template thumbnails: node ids live in src/data/recipes.json. 960 px on the longest edge.
const TEMPLATES = ["EV-01", "EV-02", "EV-03", "EV-04", "EV-05", "EV-06", "EV-07", "SO-01", "SO-02", "SO-03",
  "SO-04", "SO-05", "SO-06", "OP-01", "OP-02", "BL-01", "BL-02", "BL-03", "EM-01", "EM-02"];
const TEMPLATE_EDGE = 960;

const masters = process.argv[2];
if (!masters) { console.error("Usage: node scripts/figma-images.mjs <masters-dir> [name ...]"); process.exit(1); }
const only = new Set(process.argv.slice(3));
const pick = (name) => only.size === 0 || only.has(name);
const sizesFile = join(root, "src", "data", "figma-images.json");
const sizes = only.size ? JSON.parse(readFileSync(sizesFile, "utf8")) : {};
let total = 0;

async function encode(src, outBase, publicPath, resize2x, quality) {
  const img = sharp(src).flatten();
  const two = await img.clone().resize(resize2x).webp({ quality, smartSubsample: true, effort: 6 }).toBuffer({ resolveWithObject: true });
  const w1 = Math.round(two.info.width / 2), h1 = Math.round(two.info.height / 2);
  const one = await sharp(two.data).resize({ width: w1, height: h1 }).webp({ quality, smartSubsample: true, effort: 6 }).toBuffer();
  writeFileSync(`${outBase}@2x.webp`, two.data);
  writeFileSync(`${outBase}.webp`, one);
  total += two.data.length + one.length;
  sizes[publicPath] = [w1, h1];
}

const outDir = join(root, "public", "figma");
mkdirSync(join(outDir, "templates"), { recursive: true });
for (const [name, [, w2, kind]] of Object.entries(IMAGES)) {
  if (!pick(name)) continue;
  await encode(join(masters, `${name}.png`), join(outDir, name), `/figma/${name}.webp`, { width: w2 }, QUALITY[kind]);
}
for (const id of TEMPLATES) {
  if (!pick(id)) continue;
  await encode(join(masters, "templates", `${id}.png`), join(outDir, "templates", id), `/figma/templates/${id}.webp`,
    { width: TEMPLATE_EDGE, height: TEMPLATE_EDGE, fit: "inside" }, 85);
}
writeFileSync(sizesFile, JSON.stringify(sizes, null, 2) + "\n");
console.log(`Wrote ${only.size || Object.keys(sizes).length} images (1x + 2x), ${(total / 1048576).toFixed(1)} MB.`);
