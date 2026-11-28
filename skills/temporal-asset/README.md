# Temporal asset generator (Claude Code skill)

Turns a request like *"LinkedIn banner 1200×627 announcing our Replay 2027 speakers, collage-led"* into
**3 named, editable variants** in the Temporal Design System Figma file, built only from the library's
component instances, variables and text styles. Every variant is WCAG-audited and screenshot-checked.
It is Temporal's version of Lovable's Brand Agent (see `docs/lovable-insights.md`).

Output lands on page **`10 · Generated`** (created on first run; the only page the skill writes to),
one dated section per request:

```
10 · Generated
└─ 2026-11-27 · LinkedIn 1200×627 · Webinar: Durable Execution 101   (section)
   ├─ A · Perspective-led · Dark
   ├─ B · Grid-led · Light
   └─ C · Type-led · Lime
```

## Install

Inside this repo it is already installed: `.claude/skills/temporal-asset` is a committed symlink to this folder,
so Claude Code picks it up when started in the repo. Elsewhere, link (or copy) it into a skills folder, e.g. from the repo root:

```bash
ln -s "$PWD/skills/temporal-asset" ~/.claude/skills/temporal-asset
```

The skill reads `figma-plugins/contrast-check/core.js` from this repo for the audit, so run Claude Code inside the repo.

Requirements:
- The Figma MCP server (remote) connected, with edit access to file `GnCOLptVmEvva3lS6BU3rT`.
- The `figma` plugin skills (`figma:figma-use`, `figma:figma-generate-design`), which the skill loads itself.

## Use

Just ask; the skill triggers on asset requests. Name the format (or size) and the message; everything else has a default.

```
LinkedIn banner 1200×627 for our webinar "Durable Execution 101", Dec 10, 9 AM PT.
```
```
Event social 1080×1350: Replay 2027 call for papers, closes Feb 14. Collage-led.
```
```
Blog header 1600×900 for "How we cut retry code by 80%". Engineering category, Light mode option please.
```
```
Instagram story for the Temporal Cloud launch in Frankfurt. Lead: perspective. Accent: pink.
```
```
Email header 1200×400 for the December newsletter, issue 12.
```
```
One-pager (US Letter) for Temporal for AI agents: 3 features, 3 stats, CTA "Talk to us".
```

Brand Hub prompt-builder format (labelled lines are read literally):
```
Format: LinkedIn 1200×627
Message: Replay 2027 speakers announced
Copy: Headline "Meet the Replay 2027 speakers" · CTA "Get your ticket"
Lead: collage
Mode: Dark
Accent: pink
```

**Comment mode.** Leave Figma comments on a generated frame, then:
```
address comments on https://www.figma.com/design/GnCOLptVmEvva3lS6BU3rT/Temporal-Design-System?node-id=22-95
```
The skill reads the comments (`get_comments`), applies them, re-audits, leaves a `Changes` note next to the frame
and lists what changed per comment (the Figma MCP cannot post replies, so resolve the threads yourself).

**Before export, always run Font Swap → Aeonik** (`figma-plugins/font-swap`): the text styles use Inter
because Aeonik is not available to Claude's Figma access.

## What it does, step by step
1. Parses format, message, lead device (grid / collage / type / stat / quote / photo / perspective), mode and accent.
   Asks only if the format or the message is missing.
2. Picks the closest recipes from page 08 (`catalog/recipes.json`) and plans 3 variants with different lead devices.
3. Builds them in one `use_figma` call with `scripts/kit.figma.js`: the Deck look by default (starfield or holographic light,
   corner glow, node field or perspective floor, one orbit, one highlighted word, grain under the content), all from library instances,
   token-bound fills and text styles.
4. Screenshots each variant and fixes clipping/overlap; runs the WCAG AA audit (`core.js`) plus a token lint
   (`scripts/lint.figma.js`: unbound paints and gradient stops, unstyled text, grain under the content, no noise effect,
   CTA buttons within the channel limit) and fixes every fail.
5. Reports links, recipes and components used, audit counts, placeholders to confirm, and the Font Swap reminder.

## Files
| Path | What |
|---|---|
| `SKILL.md` | The workflow Claude follows |
| `catalog/components.json` | 120 components/sets from pages 02, 03, 05, 06, 07 (incl. the Deck kit: `Atmosphere/*`, `Mark/*`, `Pixel blocks/*`, `Texture/Grain`, `Grid/Node field`): name, key, node id, page, description, variant and text properties |
| `catalog/recipes.json` | The 20 `Card/Recipe` recipes from page 08 (rewritten for the Deck look) with the example asset node next to each |
| `catalog/formats.json` | All formats and sizes from the build brief, margins, safe zones, matching recipes |
| `references/` | Component quick reference, layout recipes per lead device, gotchas, comment mode |
| `scripts/kit.figma.js` | Build helpers pasted into each Figma call |
| `scripts/lint.figma.js` | Audit block (after `core.js`) |
| `scripts/extract-components.figma.js`, `scripts/extract-recipes.figma.js`, `scripts/build-catalog.mjs` | Catalog generator |

## Regenerating the catalog
When components or recipes change in Figma, ask Claude Code:

> Regenerate the temporal-asset catalog.

which does, or do by hand:
1. Run `scripts/extract-components.figma.js` via the Figma MCP `use_figma` tool once per page, replacing `__PAGE_ID__`
   with `10:93`, `10:94`, `10:96`, `10:97`, `10:98` (in parallel). Save each JSON result as `02.json`, `03.json`,
   `05.json`, `06.json`, `07.json` in one folder.
2. Run `scripts/extract-recipes.figma.js` once; save the result as `recipes.json` in the same folder.
3. `node skills/temporal-asset/scripts/build-catalog.mjs <that folder>`
4. If ids changed, update `references/components-quickref.md`.

Formats live in the `FORMATS` table inside `build-catalog.mjs`.

## Test runs
**2026-11-27, Deck look (current library).** LinkedIn 1200×627, webinar "Durable Execution 101", section `68:2494`
([open](https://www.figma.com/design/GnCOLptVmEvva3lS6BU3rT/Temporal-Design-System?node-id=68-2494)):

| Variant | Build | AA | Lint |
|---|---|---|---|
| A · Perspective-led · Dark | Starfield, Glow cool, Horizon floor, Orbit arc, Asteroid, Tag Blue, H1 with lime box `[101]`, Pixel blocks/Timeline, Grain | 5 / 0 / 0 | clean |
| B · Grid-led · Dark | Starfield, Glow warm (corner), Node field, Orbit arc, Shooting star, Display/L with mint `Durable`, Edge stack, Grain | 5 / 0 / 0 | clean |
| C · Holographic agenda · Light | Holographic light, Glow cool, Node field, H1 with lime box, agenda panel with `Mark/Node` rows, Corner light, Grain Light | 9 / 0 / 0 | clean |

Lint = 0 raw paints, 0 off-brand gradients, 0 unstyled text, `Texture/Grain` full frame under the content, no noise effect style, buttons ≤ the channel limit.

**Earlier runs (pre-restyle library, kept for comparison):** sections `22:94` (LinkedIn), `24:970` (Replay 2027 CFP
social), `27:1024` (blog header), 50 text layers, 0 fails. They use the old flat look and no grain.
