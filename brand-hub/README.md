# Temporal Brand Hub

Self-serve brand portal for the **Cosmic Pop** marketing system: logo, color, type, grids, collage,
graphic elements, components, content blocks, templates, accessibility, rules, plus small tools
(logo exporter, social card generator, email signature). Inspired by Lovable's Brand Hub
(`../docs/lovable-insights.md`).

Static Next.js app (App Router, TypeScript, `output: "export"`). No backend, no auth.

```bash
cd brand-hub
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in out/
npm run lint:tokens  # fails on raw hex / rgb() / hsl() outside tokens/
```

## Where things come from

| What | Source |
|---|---|
| Colors, sizes, text styles | `../tokens/tokens.css` and `tokens.json` (exported from Figma). `npm run sync:tokens` copies them into `src/tokens/` (git-ignored) before every dev/build. **Never hard-code a color**: use `var(--color-…)` in CSS or `tokens.json` in code. |
| Logo | `src/data/logo.ts`: paths exported from Figma `Logo/Temporal` (16:3252) with `exportAsync({format:'SVG_STRING'})`. Fills are applied from tokens at render time. |
| Templates | `src/data/recipes.json`: the 20 `Card/Recipe` instances on Figma page 08 (text properties). |
| Rules index | `src/data/rules.ts`: Figma page 04 › 08 Rules index. |
| Images | `public/figma/`: screenshots of key Figma frames, served at 1x and 2x (retina) with `srcset`. Export each node as PNG at **2x the widest CSS width it's shown at** (full content width 1120 px → 2240 px, half-width grid cell → 1400 px, template thumbnails → 960 px on the longest edge), with `download_assets` (`defaultScale`) or `exportAsync({format:'PNG'})`. Then run `node scripts/figma-images.mjs <masters-dir>` (add image names, for example `comp-nav-footer block-footer`, to re-encode only those and keep the rest): it writes `name.webp` (1x) and `name@2x.webp` (2x) as WebP (q90 for text-heavy specimens, q82 for compositions, content blocks and imagery with starfield or grain; templates q85) and `src/data/figma-images.json` (1x sizes, used for `width`/`height`). The node list lives in that script. Keep `public/figma` under about 20 MB. Re-export when the file changes. |
| Brand Agent formats | `src/data/formats.ts` mirrors `skills/temporal-asset/catalog/formats.json`. |

## Fonts

Inter + Space Mono from Google Fonts until Aeonik is licensed for web. Change `--font-sans` in
`src/app/globals.css` (and load the font) to switch.

## Hosting

Deployed on Vercel as `temporal-brand-hub` (team `info-matejtomancs-projects`): https://temporal-brand-hub.vercel.app.
Root directory `brand-hub`. Every push to `main` redeploys production, and every PR gets a preview URL.
The production URL is public on the Hobby plan, so don't put anything confidential in the Brand Hub.
Any other static host works too (`out/`); for a sub-path build with `NEXT_PUBLIC_BASE_PATH=/repo-name npm run build`.
