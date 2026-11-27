# 08 · Applications: hand-over note

Page `10:99`, file `GnCOLptVmEvva3lS6BU3rT`. Boards stacked top to bottom:

| Board | Node |
|---|---|
| Applications / 00 Header | 12:2383 |
| Applications / 01 Events · Durable Futures | 12:3018 |
| Applications / 02 Social posts | 12:7501 |
| Applications / 03 One-pagers | 12:9296 |
| Applications / 04 Blog + email headers | 12:11415 |
| Applications / 99 Local kit (swap for shared components) | 12:2387 |

## Local components to swap for shared ones
Pages 02, 03, 05 and 06 were empty when this page was built, so these were made locally on 10:99:
- `Logo/Temporal wordmark` 12:2390 (vector from Deck, fill bound to text/primary)
- `Tag/Pill` 12:2401, `Button/CTA block` 12:2403, `Card/Speaker` 12:2510, `Card/Recipe` 12:2521 → page 06
- `Element/Node grid` 12:2412, `Element/Perspective floor` 12:2452 → page 02
- `Element/Orbit arc` 12:2497, `Element/Glow` 12:2500, `Element/Pixel cluster` 12:2405, `Element/Code window` 12:2514 → page 05
- `Cutout/Asteroid` 12:2502, `Cutout/Moon surface` 12:2504, `Texture/Starfield` 12:2506, `Texture/Holo light` 12:2508 → page 03/05

Swap: select all instances of a local main component, then use "Swap instance" to the shared one. Overrides used: fill on Tag/CTA, glow ellipse fill, floor stroke color (B2), logo vector fill (S3).

## Recipes
Every asset has a `Card/Recipe` instance to its right. Its text properties are ID, Title, Format, Lead, Grid, Elements, Color, Type and Notes, so they can be read by code.

## Gotchas found
- Asteroid image has a black background. Use blend SCREEN on dark; on light assets put it inside a dark "space window" frame.
- Moon-surface image: the visible strip sits in the lower part of the image and nearly vanishes on black.
- Dark-mode frames nested inside Light-mode frames: text bound to text/primary rendered with the paint's fallback color (black) in screenshots. Fix: give the bound paint a white fallback color.
- Display/XL (120) is too small for large-format print (backdrop at full size needs ~240) and for stat-led social.
