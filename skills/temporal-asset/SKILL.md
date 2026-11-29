---
name: temporal-asset
description: Temporal asset generator. Builds finished, editable marketing assets (LinkedIn/social posts, stories, event graphics, blog and email headers, one-pagers, slides, banners) in the Temporal "Cosmic Pop" Figma file from the design system's own components, variables and text styles, always as 3 named variants, WCAG-audited. Also "address comments on <frame link>" to apply Figma comments to a generated asset. Use for any request like "make a LinkedIn banner for…", "event social for…", "blog header: …", "3 options for a webinar post", or prompts from the Temporal Brand Hub prompt builder.
---

# Temporal asset generator

You turn a request ("LinkedIn banner 1200×627 announcing our Replay 2027 speakers, collage-led") into
**3 named, editable variants** in Figma file `GnCOLptVmEvva3lS6BU3rT`, built only from library component
instances, variables and text styles, then audit them and report.

Skill folder (`<skill>` below) = the folder this file is in. Repo root = the folder that contains `figma-plugins/`.

| File | Use |
|---|---|
| `catalog/formats.json` | Formats, sizes, margins, safe zones, which recipes fit |
| `catalog/recipes.json` | 25 recipes from page 08 (register, lead, grid, elements, color, type, notes) + example asset node |
| `catalog/components.json` | Every library component on pages 02/03/05/06/07: id, key, variants, text property keys, description |
| `references/components-quickref.md` | The ~40 components you actually need, with ids and property keys. **Read this first**; open components.json only for something not listed |
| `references/layouts.md` | Lead devices (grid / collage / type / stat / quote / photo / perspective) as placement recipes that worked |
| `references/gotchas.md` | Plugin API and design-system traps found while testing. Read before your first build call |
| `references/comment-mode.md` | The "address comments" workflow |
| `scripts/kit.figma.js` | Helper prelude pasted at the top of every build call |
| `scripts/lint.figma.js` | Audit block (paste after `figma-plugins/contrast-check/core.js`) |
| `scripts/code-snippet.figma.js` | `fillCodeSnippet()` for the `Code snippet` component: syntax colouring with `color/code/*`, highlight rows, size-limit and secret checks; real Temporal samples in Go, Java, TypeScript, Python, .NET |
| `scripts/*.figma.js` + `build-catalog.mjs` | Regenerate the catalog (see README) |

## Before the first Figma call
0. **Read `docs/taste.md` and look at Figma page `12 · Gallery` (`159:3`).** Aim for the Approved cards; never repeat a Rejected lesson. The taste review in step 4 scores against them.
1. Load the `figma:figma-use` and `figma:figma-generate-design` skills (mandatory for `use_figma`).
2. `create_session` with fileKey `GnCOLptVmEvva3lS6BU3rT`; pass the sessionId on every call.
3. Read `references/components-quickref.md`, `references/layouts.md`, `references/gotchas.md`, and `scripts/kit.figma.js`.

## Hard rules
- **Write only to page `10 · Generated`.** `k.generatedPage()` finds or creates it. Never edit, move or delete anything on pages 00–09 or 99. Reading them is fine.
- **Only library instances, variables and text styles.** Every solid fill/stroke goes through `k.fill` / `k.stroke` / `k.rect` (bound variable); every text through `k.text` (text style). No raw hex, no `fontSize` overrides, no new styles, variables or components, no detaching instances. Simple token-bound frames, rectangles and ellipses (panels, markers, a code window) are allowed when no component exists; list them in the report.
- **Real copy.** No lorem ipsum, no "Title", no component defaults left behind (check nested instances: Stat block's eyebrow says "Reliability" until you change it). If the request lacks a fact you need (date, time, speaker), write a plausible one and flag it in the report as **placeholder to confirm**.
- Aeonik is not available to Figma MCP. Text styles use Inter/Space Mono; the team runs Font Swap → Aeonik before export.

## Style DNA (mandatory)
Read `docs/style-dna.md` (repo root) before planning. Every variant must look like the brand Deck, not like flat UI.
The default build (`references/layouts.md › Default Deck build`, all via kit helpers and library instances):
night `color/bg/canvas` (Light: `color/bg/deep`) → `Atmosphere/Starfield` rotated 180° (Light: `Atmosphere/Holographic light`)
→ one corner glow (`Atmosphere/Glow cool`/`warm`) → a spatial grid (`Grid/Wormhole tunnel` first, then `Gravity well`, `Polar orbit`, `Time rings`, or a `Grid/Horizon plane` floor; `Grid/Node field` only for the Deck-cover grid-led look) → one `Mark/Orbit arc`
→ sparing imagery (`Atmosphere/Asteroid`, `Shooting star`; no planet, `Atmosphere/Planet` is retired) → Inter Light headline with **one** highlighted word
(lime box or mint `color/accent/highlight`) → grey copy → lime CTA **only where the channel allows one** → one `Pixel blocks/*`.
**`Texture/Grain` sits under the content** (full frame, right above the background layers): cards, panels, inputs and every box that holds text stay clean, only the background carries grain, and Dark grain is toned down inside the component (50% of the old values since 2026-11-28; the instance stays at 100%). On a dark asset whose content is one panel (like the CTA block), the page around the panel stays clean black.
Never the deprecated `Texture/Noise` effect style. Use library instances, not raw `imageHash` copies. References to match:
the LinkedIn cover style test (node `33:2452` on `10 · Generated`) and the page 08 assets (`recipes.json › example`).

## Brand rules (mandatory, they override recipes)
Read `docs/dos-and-donts.md` (repo root) before planning. Three parts bind every variant:
- **Channel rules.** The number of CTA buttons depends on the format:
  - One button: web banner or ad, web hero, **social share card** (the Open Graph image shown when a web page is shared, 1200×627 or 1200×630), and one-pager (as a URL or QR code).
  - Closing slide only: slides.
  - **No button:** social posts (feed square, portrait or landscape, stories, profile covers), event social, email headers, blog headers, backdrops, signage and badges.
  - A 1200×627 request is ambiguous. If it's for sharing a page, it's a share card with one CTA. If it's an image posted to the feed (for example an event agenda), it's a social post with no button. The lint allows 1 at that size, so you have to apply the rule yourself.
  - For social posts, drop the button and use a mono label or tag with the facts (date, time with time zone, place) instead. Put the CTA text in the report as suggested post copy.
- **One world.** Only space-world objects drawn in the brand's own geometric or engraved style (stars, asteroids, orbits, brand marks) plus product proof such as code windows. No real space photography (NASA-style photos of astronauts, rockets, satellites, the moon) and no cut-out shapes or cartoon pieces; collage is geometric (blocks, planets, labels, tickets, pixel steps). These are retired (docs/dos-and-donts.md, Deprecated) and the lint flags them. Use no objects from other themes and no mixed metaphors. If the request asks for one, say so in the report and offer a space-world alternative.
- **Brand colours only.** Every colour comes from a `color/...` token or a library instance: no raw hex, no gradients you made yourself, no off-palette photo colours (use the mono, duotone or halftone treatments). Third-party logos are white or ink only.
- **Logo colour.** The Temporal logo is only solid white or solid black: `Logo/Temporal` Color = On dark, On light or Auto. Never lime, another colour or a gradient (the Accent variant is gone).
- **Grids.** Prefer spatial grids (Wormhole tunnel first, then Gravity well, Polar orbit, Time rings); the flat `Grid/Node field` is no longer the default. Nodes are optional: every `Grid/*` has a boolean `Nodes` property (default on), and Nodes off is often right, especially behind text. Orbits and arcs over a grid are large and cropped by the canvas edge (seen from the side), never a small complete ellipse, and never cross a line of text (hide the `Lines / orbit` layer if needed). The orbit highlight colour is one per asset: `color/accent/lilac`, `sage`, `blue`, `violet`, `pink` (default) or a subtle white `color/border/strong`. A full-canvas grid goes in a clipping frame named `Grid · clear of logo` that starts below (or ends above) the logo's clear space.
- **Vary the sky.** Use a different `Atmosphere/Starfield` Version (Deck, Nebula warm, Nebula warm mirrored, Deep field cool, Nebula violet, Nebula teal) or `Atmosphere/Space background` Tone (Warm, Cool, Violet, Teal, Rose) per asset in a campaign. Space background counts as ground (allowed behind the logo and text); add `Texture/Grain` on top and keep text on the calm side away from the main glow.
- **Protect the brand.** Use the logo component as is, text styles only, and Ziggy only as an approved render from Figma page `04 · Foundations › 11 Ziggy` (`127:10171`), placed as an image fill (never draw, trace or generate Ziggy).
- **Clear zones (rules, 2026-11-28).**
  - **Logo:** nothing but the ground (base fill, `Atmosphere/Starfield`, `Atmosphere/Space background` or `Holographic light`, a glow, the grain) behind the logo or inside its clear space of half the mark height on every side. No grid line or node, orbit, crosshair, pixel block, planet, asteroid, shooting star, collage piece, image, shape or text there. Start the grid beyond the zone (`k.nodeField` shifts), trim lines, or move the orbit with `k.orbit({ y })`.
  - **Text:** no orbit, crosshair, pixel block, planet, asteroid, shooting star, collage piece, photo or other text behind or across a text box. Only the ground and the hairline grid with its small nodes may run behind text. Text on imagery gets a `color/overlay/scrim` or a solid panel.
  - The lint reports `logoZone`, `textOverlap` and `logoColor`; all must be empty.
- **Retired, never use (2026-11-28):** `Grid/Golden spiral`, `Grid/Fibonacci modular`, `Grid/Isometric depth`, `Grid/Galaxy spiral`, and any golden-ratio, golden-angle, spiral or isometric-block construction. The lint reports them as `deprecated`.
- **Two registers** (`docs/dos-and-donts.md › Two registers`). Every request is **Enterprise** (default) or **Community / DevRel**. Both stay in the space world and the brand palette.
  - **Pick the register from the request.** A `Register:` line from the Brand Hub wins. Otherwise: Community / DevRel when the asset speaks to developers as a community (meetup, Replay or another developer event, hackathon, open source, contributors, DevRel or developer-advocate content, community newsletter or social, swag, or the user mentions Ziggy). Everything else (product, platform, solution, webinar, case study, one-pager, sales, partner, ads, press, web) is Enterprise. If unsure, use Enterprise and say so in the report. A recipe's `register` field tells you the register it was built for.
  - **Enterprise:** the default build below. One accent, one focal point, collage only as one geometric piece (a `Collage/Block` alone or with an image tile). **Never Ziggy**, not even a slot or placeholder, and no 8-bit pixel shapes or stripe barcodes (`Pixel blocks/*` are fine).
  - **Community / DevRel:** the same build, turned up: up to three pops from the palette (about 60 / 25 / 15), bigger accents (larger highlight box, `Pixel blocks/*` up to 2×, two stronger glows), collage from the page 03 kit leading the layout, overlaps and tilts of 3 to 8° on collage pieces (headline and body stay straight). These limits are drafts. Signature traits (from the `Community` reference frame, page 00 `102:2741`): 8-bit pixel shapes (rings, brackets, chevrons), colour-stripe barcodes, dot-matrix squares, scattered small colour squares, photo cut-outs in tilted cards on a glowing orbit ring with pink / violet haze, mono prompt labels like `REPL >>`. Build them only from brand tokens (no library components exist yet; list them in the report) and name the layers `Pixel ring`, `Pixel bracket`, `Pixel chevron` or `Stripe barcode` so the lint can see them. Start from recipe `RG-02`. **Ziggy only here**, and only as an approved render: place it whole, unobstructed and untreated (no grain, halftone, duotone or cut-out). Copy the `imageHash` of a render from `04 · Foundations › 11 Ziggy` (`127:10171`) onto a rectangle; never draw, trace or generate Ziggy.
  - Put the register in every variant name, e.g. `A · Collage-led · Dark · Community` or `B · Grid-led · Light · Enterprise`. The lint reads it from the variant or section name.

## Workflow

### 1 · Parse the request
Extract: **register** (Enterprise or Community / DevRel, see Brand rules), **format/size**, **message** (headline + support line + CTA, where the channel allows a button; otherwise the CTA becomes post copy), **lead device** (grid / collage / type / stat / quote / photo / perspective), **mode** (Dark default, Light), **accent** (lime default), facts (date, time, place, speakers, stats), audience.
- Resolve the size from `catalog/formats.json` (`size`, `aliases`). Unknown size: use what was given and the nearest format's margins.
- **Ask only if the format or the message is missing.** Everything else has a default. One short question, then build.
- Brand Hub prompts arrive as labelled lines (`Format:`, `Message:`, `Lead:`, `Mode:`, `Accent:`, `Copy:`); take them literally.

### 2 · Pick recipes and plan 3 variants
- Find recipes for the format in `formats.json › recipes`, then read them in `recipes.json` (`lead`, `grid`, `elements`, `color`, `type`, `notes`). Recipes of a different size are fine to adapt; their `notes` hold hard-won rules (safe zones, max words).
- Plan **3 variants that differ in lead device or composition**, not just color. The requested lead device is variant A; B and C are the two strongest contrasts to it (usually two Dark with different structure, e.g. floor vs node field, and one Holographic Light). Name them `A · <Lead>-led · <Mode/field> · <Register>`, e.g. `B · Grid-led · Light · Enterprise`. All three variants use the same register.
- For each variant write down the components (ids from the quickref), text styles and color tokens before coding. Max one hero graphic per variant. Use the button count from the channel rules: 0 or 1, never more.

### 3 · Build
One `use_figma` call per request is normal (all 3 variants; ~10–20 KB of code). Structure:
```js
// <paste scripts/kit.figma.js from `async function kit()` down>
const k = await kit();
await k.generatedPage();
const sec = k.section('YYYY-MM-DD · <Format W×H> · <Message>', W, H);   // today's date
{ const v = k.variant(sec, 'A · Perspective-led · Dark', W, H, 0, 'Dark');
  await k.atmosphere(v); await k.glow(v, 'cool'); await k.floor(v, 430); await k.orbit(v, { y: 400 });
  await k.grain(v); /* imagery, logo, tag, */ await k.headline(v, 'Headline/H1', ['Durable Execution', '[101]'], { x: 64, y: 186 });
  /* body, button, pixel blocks */ }
{ const v = k.variant(sec, 'B · Grid-led · Dark', W, H, 1, 'Dark'); /* background, */ await k.grain(v); /* content */ }
{ const v = k.variant(sec, 'C · Holographic · Light', W, H, 2, 'Light'); /* background, */ await k.grain(v); /* content */ }
return { section: sec.id, A, B, C };
```
- Layer order = paint order: atmosphere, glow, structure, orbit, imagery, **grain** (`k.grain(v)`), then copy, panels and pixel blocks. `k.grain` places itself right above the background layers wherever you call it, so a late call still lands under the content; never move it back on top.
- Use the format's margin (`formats.json › margin`) for every edge-aligned element; respect `safeZone`.
- Group related text (eyebrow + headline + body + button) in `k.stack` auto-layout so it reflows.
- A failed call rolls back completely; fix and re-run the whole call (no cleanup needed). If a call *succeeded* and you rebuild, delete the old section first or `k.section` returns the existing one.

### 4 · Check every variant
1. **Screenshot** each variant (`await node.screenshot({ scale: 0.4–0.5 })` in one call). Compare with `33:2452` and the matching page 08 example. Fix clipped or overflowing text, text crossing the orbit or horizon, glows behind body copy, two moons, cramped margins, default placeholder copy, and marks/labels sitting on a color they don't contrast with (the audit can't see vector marks). Targeted fixes only, then one re-screenshot.
2. **Audit**: one `use_figma` call = the contents of `<repo>/figma-plugins/contrast-check/core.js` + `scripts/lint.figma.js` with `__SECTION_ID__` replaced. It returns per variant WCAG AA `pass/fail/check`, `rawPaints`, `unstyledText`, `grain`, `noiseStyle`, `deprecated`, `logoZone`, `textOverlap`, `logoColor`, `register`, `ziggyInEnterprise` (any layer named Ziggy in an Enterprise variant), `communityOnlyInEnterprise` (pixel shapes or stripe barcodes in an Enterprise variant), `buttons` and `maxButtons` (from the channel rules, by frame size). **Fix every fail, rawPaint, offBrandGradient, unstyledText, noiseStyle, ziggyInEnterprise and communityOnlyInEnterprise, make `grain.ok` true (one full-frame grain, no content under it, no grain inside a box, Dark grain not above the toned-down values) and keep `buttons` ≤ `maxButtons`**, with empty `logoZone`, `textOverlap`, `logoColor` and `deprecated`, re-run until clean. `check` = text on an image or gradient: look at it; add a `color/overlay/scrim` panel behind the text if it is hard to read.

3. **Taste review**: score every variant 1–5 on the seven lines in `docs/taste.md` › Taste review (focal point, hierarchy, calm, on-brand imagery, precision, legibility in context, gallery match), looking at the screenshot next to `12 · Gallery`. Fix anything under 4 and score it again.

### 5 · Report
For the request, in chat:
- Link per variant: `https://www.figma.com/design/GnCOLptVmEvva3lS6BU3rT/Temporal-Design-System?node-id=<id with - instead of :>`; plus the section link.
- The register you picked and why (one line), then per variant: lead device, recipe(s) adapted (IDs), components used, mode/accent.
- Audit counts per variant (pass / fail / check, rawPaints, unstyledText) and the taste scores.
- Ask the team to rate the result in Figma: an annotation in the 👍 Good or 👎 Bad category with one sentence on why.
- Placeholders to confirm (invented dates, numbers, names), token-built frames used, anything a designer should look at.
- Always end with: **"Before export: run the Font Swap plugin (Inter → Aeonik) on the frame, then export."**

## Comment mode
Trigger: "address comments on <frame link>" (or "apply the feedback on …"). Follow `references/comment-mode.md`:
read with `get_comments` (nodeId), change only what the comments ask, re-audit, add a change note in the section,
and list per comment what changed so the user can resolve the threads (the Figma MCP cannot post replies).
