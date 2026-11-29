# Components quick reference

All ids are local to file `GnCOLptVmEvva3lS6BU3rT`; use them with `k.inst(parent, id, { variant, text, bool, … })`.
Text property keys are the full keys (`Label#12:0`). Full list with descriptions: `catalog/components.json`.
Regenerate if ids stop resolving (see README).

## Deck look kit (default for every asset, see `docs/style-dna.md`)
Use these before anything else; the kit helpers in brackets place them with the right defaults.
| Component | id | Use |
|---|---|---|
| Atmosphere/Starfield | set `171:2235` | Component set, property `Version`: Deck (original, default), Nebula warm, Nebula warm mirrored, Deep field cool, Nebula violet, Nebula teal (crops, mirrors and hue shifts of the cleaned Deck image, 2044×1150). Dark base image. W × max(1.35H, 0.5625W), **rotated 180°** at (W, H) so the photo's moon sits top-right [`k.atmosphere`]. Use a different Version per asset in a campaign. The photo has its own moon: don't add a planet |
| Atmosphere/Space background | set `171:2262` | Property `Tone`: Warm, Cool, Violet, Teal, Rose. A Starfield version plus two lens-gradient glows (Glow/Soft blur 180) partly off-canvas. Resize to the format, add `Texture/Grain` on top, text on the calm side away from the main glow. Counts as ground (allowed behind the logo and text). Page 05, frame `GFX / 10 Starfields & space backgrounds` (`171:2219`) |
| Atmosphere/Holographic light | `39:2670` | Light base (Light mode locked), scaled to cover [`k.atmosphere` on a Light variant] |
| Atmosphere/Glow cool | `39:2648` | Image glow, top-right, partly off-canvas, ~60% [`k.glow(v,'cool')`] |
| Atmosphere/Glow warm | `39:2643` | Gradient glow, bottom-left corner, ≤ 0.5× the long side, ~75%; never behind body copy [`k.glow(v,'warm')`] |
| Atmosphere/Asteroid | `39:2653` | Engraved hero object (Lighten), cropped off a top edge/corner. Dark only |
| ~~Atmosphere/Planet~~ | `39:2658` | **Retired 2026-11-29, deleted.** Use `Atmosphere/Asteroid`, a `Collage/Block` (alone or with an image tile) or no hero |
| Atmosphere/Shooting star | `39:2663` | Once, small, across empty sky |
| Grid/Node field | `39:3206` | Flat grid on its right 60%, nodes, crosshairs, marker. **No longer the default**: keep it for the Deck-cover grid-led look. Has the `Nodes` boolean. Scale to cover, right-aligned [`k.nodeField`] |
| Grid/Horizon plane (floor crop) | `12:4672` | Perspective floor for webinars/events/product news [`k.floor(v, top)`] |
| Mark/Orbit arc | `39:2676` | Exactly one per layout, wider than the frame [`k.orbit`] |
| Mark/Crosshair · Mark/Marker | `39:2681` · `39:2687` | White `+` on grid corners (2–3); square on the orbit (1) |
| Mark/Node | `39:2696` | Color: Teal, Yellow, Pink, Orange. 7×7; list markers, scattered nodes |
| Pixel blocks/Stepped bars · Edge stack · Timeline · Corner light | `40:2633` `40:2644` `40:2656` `40:2671` | One per layout, at an edge or beside imagery, never behind text. Corner light = Light layouts. Edge stack: resize to (40, H − 80) |
| Texture/Grain | `50:2297` | Mode: Dark, Light. **Full frame on every asset, under the content** (right above the background layers; boxes with text stay clean). Keep the instance at 100%: the component carries the strength (Dark toned down to 50% of the old values on 2026-11-28) [`k.grain`]. Never the old `Texture/Noise` effect style |

Headline highlight: `k.headline(v, style, ['Temporal 101', 'in [Go]'])` → lime box (`color/accent/primary` + `text/on-light`);
`'*Never* lose a'` → mint word (`color/accent/highlight`, mint on dark / blue on light). One highlight per asset.

## Brand + UI (page 06)
| Component | id | Variants | Text / props |
|---|---|---|---|
| Logo/Temporal | `16:3252` | Type: Full, Mark only · Color: On dark (white), On light (black), Auto (flips with mode). Only solid white or black, never lime or another colour | - Use `Auto` on canvas grounds (flips with mode); `On light` on lime/yellow/pink/sage fields; `On dark` on blue/violet/photos. Min Full width 96 |
| Button | `12:1640` | Style: Primary, Secondary, Ghost, Link · Size: M, L | `Label#12:0`, bool `Show icon#12:9`. Deck style: sharp, mono uppercase. Use Primary L with `Show icon` false and the arrow in the label (`'Save your seat →'`). One Primary per variant |
| Tag | `12:1664` | Color: Lime, Blue, Violet, Yellow, Orange, Pink, Lilac, Sage, Outline | `Label#12:27`, bool `Show marker#56:0`. Square with ■ marker. Blue = category (Webinar, Event, Engineering), Lime = date/CTA-adjacent; others sparingly |
| Eyebrow | `12:1677` | Tone: Accent, Muted · Size: L, S | `Label#12:37`, bool `Show marker#12:42` |
| Card | `12:2347` | Type: Feature, Blog, Event, Resource | `Title#12:73`, `Description#12:78` (fixed 400 wide) |
| Stat block | `12:2365` | Style: Line, Filled | `Number#12:83` (≤6 chars), `Label#12:86`. Line = grid/line rule + teal node; Filled = #1E1E1E panel. **Nested Eyebrow says "Reliability"**: `k.nested(inst, 'Eyebrow', { Label: '…' })` |
| Quote | `12:2382` | Layout: Large, Card | `Quote#12:89`, `Name#12:92`, `Role#12:95` (defaults are placeholders) |
| Code snippet | `113:1406` | Size: Web, Slide, Social, Booth · Theme: Dark, Light | `Language#113:0` (Go, Java, TypeScript, Python, .NET), bool `Line numbers#113:9`, `Window chrome#113:18`. Fill it with `fillCodeSnippet(inst, { code, lang, highlight: [n…] })` from `scripts/code-snippet.figma.js` (writes the code, colours it with `color/code/*`, sets highlight rows, warns over the size limit or on secrets). Limits: Web 24×80, Slide 16×72, Social 12×46, Booth 8×40. Theme follows the asset (Light on light). Real SDK code only. Highlight rows are `Code/Line highlight` `113:1061` (State Off/On) |
| Logo wall | `12:2924` | Layout: Row, Grid | Fictional placeholder logos: never in a real asset without approval |
| Icon/Arrow right · up right · Plus · Play · Download | `12:1592` `12:1594` `12:1596` `12:1598` `12:1600` | — | — |

## Graphic elements (page 05): older flat set
The pattern fills, flat planets, Glow orb and Ring stack predate the Deck restyle. Prefer the Deck kit above;
use these only for illustrated or Light-only layouts, or as small accents.
| Component | id | Notes |
|---|---|---|
| Pattern/Star field Fill | `16:3857` | Size: 1440×810, 1080×1080, 1920×1080. Full-bleed background; crop by frame, never scale up |
| Pattern/Node grid Fill | `16:5466` | same sizes; grid-led backgrounds (works Light too) |
| Pattern/Dot matrix Fill | `16:3494` | same sizes; quiet texture |
| Pattern/Crosshair grid Fill | `16:5651` | same sizes; behind stats/data |
| Pattern/Stipple noise Fill | `16:5836` | same sizes; texture over flat color fields |
| Shape/Glow orb | `12:2577` | 240px; `scale` 2–3 behind headline/hero. Layer blur |
| Shape/Orbit mark | `12:2765` | Signature mark; scale as one unit |
| Shape/Ringed planet | `12:2588` | Single hero shape |
| Shape/Planet/Lime · Blue · Pink · Sun | `12:2553` `12:2559` `12:2565` `12:2571` | Blue planet for Light grounds |
| Shape/Arc/Half | `12:2741` | Trajectory / horizon arc |
| Shape/Comet | `12:2750` | Momentum, launches |
| Shape/Star/Sparkle · Twinkle · Burst | `12:2640` `12:2654` `12:2646` | 1–3 small accents |
| Shape/Pixel/Blocks | `12:2726` | 160×80 corner anchor |
| Shape/Ring stack | `12:2634` | Retries, durability |
| Shape/Wireframe sphere | `12:2603` | Technical hero |
| Frame/HUD | `12:4774` | `Top label#12:113`, `Readout#12:114`; around a hero visual or stat |
| Frame/Corner brackets | `12:4755` | Frame an image/stat/quote; resizable |
| Frame/Label tag | `12:4790` | Style: Outline, Solid, Ghost, Blue · `Label#12:115` |
| Frame/Data callout | `12:4797` | `Label#12:119`, `Value#12:120` |
| Divider/Line | `12:4811` | 1px rule (resize width) |
| Divider/Label | `12:4883` | `Label#12:121` |
| Icon/Rocket · Retry · Workflow · Clock · Infinity · Signal | `12:4920` `12:4959` `12:4969` `12:4952` `12:4984` `12:4977` | 24px line icons |

## Grids (page 02) - all 1440×810, transparent, resize with `rescale`. Restyled: hairline `grid/line`, node colours, `color/orbit` arcs (pink default; lilac, sage, blue, violet or subtle white allowed, one per asset), no lime. **Every Grid/* has a boolean `Nodes` property (default on; Nodes off often, especially behind text).** Orbits/arcs are large and run off the canvas edge. **Prefer the spatial grids: Wormhole tunnel first, then Gravity well, Polar orbit, Time rings.** `Grid/Node field` (above) is no longer the default
| Component | id | Best for |
|---|---|---|
| Grid/Horizon plane | `12:4672` | Large arc rising off the right edge. Launch, webinar, "the future"; use as a floor crop (`k.floor`), horizon ≈ 45% of the instance height |
| Grid/Wormhole tunnel | `12:4728` | Events / conferences; headline centered in the portal. Dark |
| Grid/Time rings | `12:4711` | Durability, uptime, countdowns; works on accent fields |
| Grid/Constellation map | `12:4701` | Community, events; Dark only |
| Grid/Gravity well | `12:4681` | One product/idea at the center |
| Grid/Polar orbit | `12:4691` | Ecosystems, integrations |

Retired 2026-11-28, never use: Grid/Golden spiral, Grid/Fibonacci modular, Grid/Isometric depth, Grid/Galaxy spiral (no golden ratio, spirals, Fibonacci or isometric blocks). The lint fails any instance of them.

## Collage kit (page 03)
| Component | id | Variants / props |
|---|---|---|
| Collage/Treatment | `12:5506` | Treatment: Mono, Duotone (Lime, Blue, Pink, Orange, Lilac, Yellow), Halftone, Grain. 320×320 tile, image on layer "Image". For people photos and the engraved deck imagery only |
| Collage/Block | `12:7203` | Color: Lime, Blue, Violet, Pink, Orange, Lilac, Yellow, Sage. 160×160, resize freely; offset 96 behind the hero (Atmosphere/Asteroid or an image tile) |
| Collage/Label | `12:7148` | Style: Lime, Pink, Lilac, Yellow, White, Outline · `Text#12:128` |
| Collage/Ticket | `12:7163` | `Number#12:134`, `Line 1#12:135`, `Line 2#12:136`, `Line 3#12:137` |
| Collage/Pixel steps | `12:7252` | Color: Lime, Pink, Blue, Orange |
| Collage/Orbit | `12:7253` | `Label#12:143` |

## Content blocks (page 07)
`Block/Hero 12:6758`, `Block/Feature grid 12:7125`, `Block/Logo bar 12:7839`, `Block/Testimonial 12:7998`,
`Block/Stats 12:8253`, `Block/CTA 12:10120`, `Block/Blog cards 12:10331`, `Block/Footer 12:10716` —
variants Theme Dark/Light × Graphic On/Off × Viewport Desktop/Mobile (+ CTA Panel Surface/Lime).
Use them for web-page requests (1440 wide), not for social.

## Not in the libraries yet (build with tokens, note it in the report)
- Speaker card / headshot frame (page 08 uses a plain image rectangle with a 1px `grid/line` border; `Card/Speaker` was deleted), agenda row, countdown day grid, QR placeholder.
- Layout grids (`Layout/*`) live on page 04 (`12:2054`…`12:2108`) and are not instanced in assets.
