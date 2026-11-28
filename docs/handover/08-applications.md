# 08 · Applications: hand-over note (iterations 3–4: Deck look, channel rules)

Page `10:99`, file `GnCOLptVmEvva3lS6BU3rT`.

| Board | Node |
|---|---|
| 00 Header | 12:2383 |
| 01 Events | 12:3018 |
| 02 Social | 12:7501 |
| 03 One-pagers | 12:9296 |
| 04 Blog + email | 12:11415 |
| 99 Local kit | 12:2387 |

All 20 asset frames kept their IDs. Their contents were rebuilt from the shared library after `temporal-design/docs/style-dna.md`. Each asset's `Card/Recipe` was rewritten: Lead, Grid, Elements, Color, Type and Notes name the exact components and styles.

## Recipe every asset follows
1. **Base.**
   - Dark: frame fill `color/bg/canvas` (night). Add `Atmosphere/Starfield` sized W × max(1.35H, 0.5625W) and rotated 180° (x=W, y=H), so the photo's red planet sits top-right instead of under text.
   - Light: explicit Light mode, fill `bg/deep`, plus `Atmosphere/Holographic light` full-bleed.
2. **One corner glow.** `Atmosphere/Glow cool` (top-right) and/or `Glow warm` (bottom-left), large and partly off-canvas.
3. **Structure.**
   - `Grid/Node field` (page 02), scaled uniformly and right-aligned, covering the right 60%.
   - Or `Grid/Horizon plane` in a clip frame (floor crop: instance height = W·810/1440, y = −0.452·H).
4. **One orbit.** `Mark/Orbit arc` across the full width.
5. **Imagery.** `Atmosphere/Asteroid`, `Planet` (cropped at an edge) and `Shooting star`, used sparingly. Collage is geometric: `Atmosphere/Planet` or `Atmosphere/Asteroid` as the hero on a `Collage/Block`, no cutouts (retired 2026-11-28).
6. **Type.**
   - Inter Light headline built as auto-layout lines. One word is highlighted: either mint text (`color/accent/highlight`, via setRangeFills) or a lime box (`accent/primary` fill, `text/on-light` text, padding 0.1em).
   - Mono uppercase labels in `text/secondary`.
7. **UI pieces.** `Tag` Blue/Lime, `Logo/Temporal` (Full, Auto). A lime `Button` (Primary L, icon off) only where people can click it or type a URL: on this page that is the one-pager (OP-01). See "Channel rules" below.
8. **Pixel blocks.** One `Pixel blocks/*` instance: Stepped bars, Edge stack, Timeline, or Corner light (light assets).
9. **Grain.** `Texture/Grain` (Dark or Light variant) as the top layer, full size.

## Channel rules: CTA buttons removed (iteration 4)
Following "Channel rules" in `docs/dos-and-donts.md`, a CTA button only goes where people can click it. Seven examples are formats without a button. In each one the button was removed and the facts moved into the image; the call to action belongs in the post copy. Each recipe card now drops `Button Primary L` from its elements and adds the note "No CTA button: CTA goes in the post copy."

| Recipe | Frame | Removed button | Replaced with |
|---|---|---|---|
| EV-04 Speaker card | 12:4555 | ADD TO CALENDAR | Tag Lime "MAR 17 · 11:00 PT / 19:00 GMT · MAIN STAGE" under the talk title; meta line shortened to "DURABLE FUTURES 2027 · SAN FRANCISCO" |
| EV-05 Countdown | 12:5508 | GET TICKETS | Short URL "TEMPORAL.IO/FUTURES" as a mono label, right-aligned on the dates line. The event-day cell turned mint, so mint is the only accent |
| EV-06 Story: call for papers | 12:5581 | SUBMIT BY JAN 15 | Mono label "SUBMIT BY JAN 15, 2027 · 23:59 PT" under the copy. Bottom 250 px left free for the link sticker |
| EV-07 LinkedIn: agenda | 12:5634 | SEE THE AGENDA | Tag Lime "MAR 16–18 · ALL TIMES PT"; meta line shortened |
| SO-01 Grid-led | 12:7505 | LEARN MORE | Short URL "TEMPORAL.IO" as a grey mono label bottom-right |
| SO-03 Type-led story | 12:7647 | START BUILDING | Nothing added. Stepped bars scaled to 70% and moved under the copy, out of the bottom 250 px |
| SO-06 Webinar | 12:8962 | SAVE YOUR SEAT | Mono label "DEC 10 · 9:00 PT / 17:00 GMT"; the top tag now reads only "WEBINAR" |

Also changed, for the "Always write event times with a time zone" rule: the wayfinding sign (EV-02, 12:3121) now reads "KEYNOTES · 9:00 PT".

Checked and unchanged:
- **Theme:** every example uses space-world objects only (starfield, asteroid, planet, orbit, grid, nodes, pixel blocks; no real space photos, astronauts or lander photos since 2026-11-28), plus a code window and speaker photos as product and people proof.
- **Colour:** all colours are bound to tokens. There is one accent per asset (lime box/tag, or mint), plus blue category tags and the small node colours.
- **One-pager OP-01:** keeps its single `Button` ("GET STARTED →") next to the spelled-out URL. One-pagers are allowed one CTA.

| | | |
|---|---|---|
| ![EV-04 speaker card](img/08-applications/ev04-speaker.jpg) | ![EV-05 countdown](img/08-applications/ev05-countdown.jpg) | ![EV-06 story](img/08-applications/ev06-story-cfp.jpg) |
| ![SO-01 grid-led](img/08-applications/so01-grid.jpg) | ![SO-03 type-led story](img/08-applications/so03-type-story.jpg) | ![SO-06 webinar](img/08-applications/so06-webinar.jpg) |

![EV-07 agenda](img/08-applications/ev07-agenda.jpg)

The recipe catalog was regenerated: `extract-recipes.figma.js` was run through `use_figma`, then `build-catalog.mjs`.
- `skills/temporal-asset/catalog/recipes.json` lists a button only for OP-01.
- `brand-hub/src/data/recipes.json` was regenerated from it, with the same fields and order.
- The library-page inputs for the build came from the existing `components.json`, so `components.json` and `formats.json` are unchanged.

## One-pagers (Deck collateral 5:46577)
- Light page (`bg/surface`) with a holographic cover band, a blue mono eyebrow, a Light H3, 2 body columns and ink icon squares.
- Stats sit on a dark band in mint Mono/Display. Mint is never used on white, because it fails contrast.
- The case study has a dark stat panel, a violet bar chart on `border/default` tracks, a warm glow along the top edge and a violet quote rule.

## Local leftovers
- `Element/Code window` (12:2514), restyled: `bg/surface` fill, `grid/line` border, node-colour dots.
- `Card/Recipe` (12:2521).

Deleted in this iteration: `Texture/Starfield`, `Texture/Holo light` and `Card/Speaker`. The speaker headshots are now plain image rectangles; this is a candidate for a shared `Card/Speaker` on page 06.

## WCAG (core.js, AA)
After iteration 4: 534 pass, 0 fail, 0 check (iteration 3: 535 pass).
- The audit can't see image layers inside instances, so I also checked text over the glows and photos visually.
- Grey labels over the warm glow were moved or switched to `text/primary` where they got close.

## Gotchas
- **Paint fallback colors:** create bound paints with `color` set to `variable.resolveForConsumer(node).value`, or screenshots render the fallback.
- **Highlight-box punctuation:** keep trailing punctuation inside the box (`[next?]`, `[remembers,]`); otherwise the line's itemSpacing leaves a gap.
- **Torn paper image:** retired 2026-11-28 together with `Collage/Cutout` and the "Moon surface + lander" photo.
