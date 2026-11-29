# Temporal marketing design system: shared build brief

Read this whole file before touching Figma. Every parallel session follows it.

## Goal
Extend the Temporal "Cosmic Pop" brand into a marketing and brand design system (not product UI).
It feeds the website, content blocks, events, one-pagers, social and Google Slides.
This is a first full pass so the team can see what is missing and iterate. Breadth over polish,
but every page must look intentional and on-brand.

Original brief: [`docs/brief.md`](brief.md)

## Figma file
- File key: `GnCOLptVmEvva3lS6BU3rT`
- URL: https://www.figma.com/design/GnCOLptVmEvva3lS6BU3rT/Temporal-Design-System
- Tools: the Figma MCP server (`use_figma`, `get_screenshot`, `get_metadata`, `search_design_system`, `generate_image`, `generate_vector_illustration`).
  Load the `figma:figma-use` skill before any `use_figma` call, plus `figma:figma-generate-design` for composed layouts
  or `figma:figma-generate-library` for components. Also load `figma-design-foundations` for design quality.
  Call `create_session` once with the file key before your first Figma call and reuse the returned session id.

### Pages (IDs)
| Page | ID | Owner |
|---|---|---|
| 00 · Kickoff plan | 9:1408 | main session only |
| 01 · Brand direction (read-only reference) | 0:1 | nobody writes here |
| 02 · Grid exploration | 10:93 | Grid session |
| 03 · Collage explorations | 10:94 | Collage session |
| 04 · Foundations | 10:95 | Foundations session |
| 05 · Graphic elements | 10:96 | Graphic elements session |
| 06 · Components | 10:97 | Components + blocks session |
| 07 · Content blocks | 10:98 | Components + blocks session |
| 08 · Applications | 10:99 | Applications session |
| 09 · Slides templates | 10:100 | Slides session |
| 10 · Generated | 22:93 | asset generation (temporal-asset skill) |
| 11 · Changelog | 86:11073 | Figma review |
| 12 · Gallery (approved and rejected examples) | 159:3 | Figma review, from 👍/👎 ratings |
| 99 · Archive · Old Temporal Web (read-only reference) | 5:54228 | nobody writes here |

### Reference nodes on page 01 (read-only)
- `5:503` "Deck": the Cosmic Pop brand direction slides (colors, type, textures, website treatment, narrative)
- `5:50602` "Replay inspiration": Replay conference collage / cutout references
- `5:51687` "Inspiration patterns cutout": pattern, cutout and grid references
- Page `5:54228`: old Temporal website components and content blocks

## Hard rules for parallel work
1. **Write only on your own page(s).** Never edit, move or delete anything on another page.
   Reading other pages is fine (switch page once per `use_figma` call).
2. **Never create, rename or edit variables, variable collections or text styles.** They are shared and were built by the
   main session. If you need a token that does not exist, use the closest one, note it, and list it in your final report
   under "Missing tokens".
3. Use the existing variables and text styles for every fill, stroke, spacing, radius and text. Hardcode only when no token
   fits (e.g. one-off illustration colors), and list those in your report.
4. Fonts: Aeonik is NOT available to the Figma MCP. Use the text styles (Inter + Space Mono). Never load Aeonik.
   The team swaps Inter → Aeonik inside the text styles later.
5. Wrap your whole page content in clearly named top-level frames (e.g. `Grid / 03 Horizon plane`). Place new top-level
   frames to the right of or below existing ones, never at (0,0) on top of other content.
6. Every page starts with a header frame: eyebrow (`Eyebrow/L`, accent color), title (`Headline/H1`), 1–3 sentence
   description (`Body/L`), so a reviewer understands the page without context.
7. Reusable things (patterns, cutouts, buttons, cards, blocks, grids meant for reuse) become **components** with clear
   names and a `description` explaining when to use them. Component names use slashes: `Grid/Horizon plane`,
   `Button`, `Block/Hero`.
8. Images: reuse Temporal's own imagery from the Deck (`5:503`) by copying `imageHash` from existing image fills.
   Do **not** paste Replay's images into Temporal work; Replay is inspiration for approach only.
   Don't generate real-looking space photography, astronauts or cutout material (retired 2026-11-28, see `dos-and-donts.md`).
   You may use `generate_image` (Figma AI credits) for other imagery, sparingly (max ~8 images per session), and report how many you used.
9. Keep `use_figma` calls sequential within your session. Take one screenshot per finished composition to check it
   (clipped text, overlaps, empty frames) and fix real defects. Don't loop on polish.
10. Content language: English.
11. Finish with a short report: what you built (frame/component names), what is missing or weak, missing tokens,
    open questions for the team, AI image credits used.

## Brand: Cosmic Pop

**Style source of truth: `docs/style-dna.md`** (measured from the Deck). Background is near-black `#141414`, not blue-black.

Narrative: Temporal as a cosmic space brand. Durable execution = things that keep running across time and space.
Look: deep space dark base, bright pop accents, grids, noise/3D textures, retro-future, vintage space collage.

### Colors (variables, collection "Color", modes Dark (default) and Light)
Primitives (hidden): Neptune Blue #434CE7, Nebula Violet #6562D9, Deep Space #1F203F, Aurora Lime #CFFF0D,
Moonlight White #F7FAFA, Moondust Sage #DADFBF, Solar Yellow #FFE44A, Mars Orange #F86D43,
Stardust Lilac #F6BAF5, Supernova Pink #F291C7, plus space/950 #15162E, space/800 #272850, space/700 #3B3D6E,
space/500 #5A5C8A, space/300 #B9BBD9, neutral/100 #ECEEF3, neutral/200 #D5D7E3.

Semantic (use these):
- `color/bg/canvas`, `color/bg/deep`, `color/bg/surface`, `color/bg/inverse`
- `color/text/primary`, `color/text/secondary`, `color/text/accent`, `color/text/inverse`
- `color/border/default`, `color/border/strong`
- `color/accent/primary` (lime), `/blue`, `/violet`, `/yellow`, `/orange`, `/pink`, `/lilac`, `/sage`
- `color/on-accent` (dark text on lime/yellow/pink/lilac/sage)

Light versions: set the frame's explicit variable mode for collection "Color" to "Light"
(`frame.setExplicitVariableModeForCollection(collection, lightModeId)`).

### Spacing & radius (collection "Spacing & Radius")
`spacing/2xs` 4, `xs` 8, `sm` 12, `md` 16, `lg` 24, `xl` 32, `2xl` 48, `3xl` 64, `4xl` 96, `5xl` 128, `6xl` 160.
`radius/none` 0, `sm` 4, `md` 8, `lg` 16, `full` 999. The brand is sharp, with no pills: `none` for cards, panels, images and every UI control (buttons, inputs, switches, tags). `sm` only for embedded UI mockups; code windows (`Code snippet`) are sharp too. `full` only for status chips (Missing, Draft, Defined, New, Pass, Fail), status dots and avatars.

### Text styles
Display/XL 120, Display/L 96, Headline/H1 72, Headline/H2 56, Headline/H3 40, Headline/H4 28 (Inter Light/Regular),
Eyebrow/L 16, Eyebrow/S 12 (Space Mono, uppercase), Body/L 22, Body/M 18, Body/S 15, Caption 13, Label/Button 16,
Stat/Number 96, Quote 40, Mono/Code 14, Mono/Display 48 (Space Mono Bold, uppercase).
Code snippets: Mono/Code Slide 32, Mono/Code Social 28, Mono/Code Booth 56 (Space Mono Regular, 150%), with syntax colours in `color/code/*` (Dark/Light).

## Iteration 2 additions (read this)

### New tokens (main session added them; use them, don't create your own)
- Overlays with built-in alpha (binding a variable to a paint drops paint opacity, so use these instead of
  hand-set opacity): `color/overlay/subtle` (8% white / 6% space), `color/overlay/medium` (16% / 12%),
  `color/overlay/scrim` (72% deep space on dark / 80% white on light: behind text over busy imagery),
  `color/overlay/accent` (16% lime on dark / 16% blue on light).
- `color/accent/signal`: lime on dark, Neptune blue on light. **Use it for small accents** (lines, markers,
  sparkles, stat rules, small squares) so they stay visible in Light mode. Keep `color/accent/primary` (lime)
  for big fills and buttons only.
- `color/text/on-dark` (always white): text on blue, violet, deep space panels and photos in any mode.
- `color/text/on-light` (always deep space): text on lime, yellow, pink, lilac, sage, white in any mode.
- `stroke/hairline` 1, `stroke/regular` 1.5, `stroke/bold` 2, `stroke/heavy` 3 (bind `strokeWeight`).
- `icon/sm` 16, `icon/md` 24, `icon/lg` 32, `icon/xl` 48.

### New text styles
- `Display/XXL` 200, `Display/Mega` 320 (print, backdrops, giant stats), `Display/L Bold` 96 and
  `Headline/H2 Bold` 56 (Inter Semi Bold, type-led layouts).
- Slides set: `Slides/Display` 160, `Slides/Stat` 240, `Slides/Title` 72, `Slides/Subtitle` 40,
  `Slides/Body` 30, `Slides/Label` 22, `Slides/Footer` 18. Slides must use these, not overridden web styles.

### Logo
One official `Logo/Temporal` component set lives on page 06 (built by the components session from the Deck vector).
Replace every stand-in wordmark/logo with an instance of it. If it doesn't exist yet when you get there, do the
rest first and come back to it at the end.

### Accessibility: WCAG contrast (required)
- Target **WCAG 2.2 AA**: 4.5:1 for text under 24px (under 18.66px if bold), 3:1 for large text and for
  meaningful non-text marks (icons, chart bars, input borders, focus rings).
- Run the contrast audit on your page(s) after your changes and fix every `fail`:
  paste the contents of `figma-plugins/contrast-check/core.js` (repo root)
  into a `use_figma` call and end it with
  `const page = await figma.getNodeByIdAsync('<your page id>'); await figma.setCurrentPageAsync(page); return await auditContrast(page, { level: 'AA', limit: 50 });`
  It resolves Dark/Light variable modes and stacked backgrounds. `check` items (text on images or gradients)
  need a visual check: add `color/overlay/scrim` behind the text or move it if it is hard to read.
- Known fail: dark text on Neptune Blue (2.56:1). Use `color/text/on-dark` on blue and violet.
- Never rely on color alone to carry meaning (add a label or icon).
- Minimum text: 12px on web/social, `Slides/Footer` 18 on slides, 6pt equivalent in print.
- Report the final audit counts (pass / fail / check) in your report.

## Formats to design for
- Web: 1440 wide desktop frames (mobile 390 where relevant)
- Slides: 1920×1080
- Social: 1080×1080, 1080×1350, 1080×1920 (story), 1200×627 (LinkedIn)
- Events: backdrop 3000×2000 (scaled), badge 4×6 in (600×900 px), signage 24×36 in (1200×1800 px)
- One-pager: US Letter 816×1056 or A4 794×1123
- Blog header 1600×900, email header 1200×400

## Principles
- Marketing and brand only, not product UI
- Variety over sameness: the system should flex across formats (not the same flat grid everywhere)
- Cosmic space narrative stays central
- Everything reproducible by the team and later by AI generation: components, named layers, written recipes
