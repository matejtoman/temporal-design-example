# Components quick reference

All ids are local to file `GnCOLptVmEvva3lS6BU3rT`; use them with `k.inst(parent, id, { variant, text, bool, … })`.
Text property keys are the full keys (`Label#12:0`). Full list with descriptions: `catalog/components.json`.
Regenerate if ids stop resolving (see README).

## Brand + UI (page 06)
| Component | id | Variants | Text / props |
|---|---|---|---|
| Logo/Temporal | `16:3252` | Type: Full, Mark only · Color: On dark, On light, Accent, Auto | — Use `Auto` on canvas grounds (flips with mode); `On light` on lime/yellow/pink/sage fields; `On dark` on blue/violet/photos. Min Full width 96 |
| Button | `12:1640` | Style: Primary, Secondary, Ghost, Link · Size: M, L | `Label#12:0`, bool `Show icon#12:9`. One Primary per variant. On a lime field use Secondary (Primary is lime too) |
| Tag | `12:1664` | Color: Lime, Blue, Violet, Yellow, Orange, Pink, Lilac, Sage, Outline | `Label#12:27` (uppercase mono). Good for dates/meta: "Live webinar · Dec 10 · 9 AM PT" |
| Eyebrow | `12:1677` | Tone: Accent, Muted · Size: L, S | `Label#12:37`, bool `Show marker#12:42` |
| Card | `12:2347` | Type: Feature, Blog, Event, Resource | `Title#12:73`, `Description#12:78` (fixed 400 wide) |
| Stat block | `12:2365` | Style: Line, Filled | `Number#12:83` (≤6 chars), `Label#12:86`. **Nested Eyebrow says "Reliability"**: `k.nested(inst, 'Eyebrow', { Label: '…' })` |
| Quote | `12:2382` | Layout: Large, Card | `Quote#12:89`, `Name#12:92`, `Role#12:95` (defaults are placeholders) |
| Logo wall | `12:2924` | Layout: Row, Grid | Fictional placeholder logos: never in a real asset without approval |
| Icon/Arrow right · up right · Plus · Play · Download | `12:1592` `12:1594` `12:1596` `12:1598` `12:1600` | — | — |

## Graphic elements (page 05)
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
| Frame/Label tag | `12:4790` | Style: Outline, Solid, Ghost · `Label#12:115` |
| Frame/Data callout | `12:4797` | `Label#12:119`, `Value#12:120` |
| Divider/Line | `12:4811` | 1px rule (resize width) |
| Divider/Label | `12:4883` | `Label#12:121` |
| Icon/Rocket · Retry · Workflow · Clock · Infinity · Signal | `12:4920` `12:4959` `12:4969` `12:4952` `12:4984` `12:4977` | 24px line icons |

## Grids (page 02) — all 1440×810, transparent, resize with `scale`
| Component | id | Best for |
|---|---|---|
| Grid/Horizon plane | `12:4672` | Launch, webinar, "the future"; horizon ≈ 44% of its height; text in the sky. Dark |
| Grid/Wormhole tunnel | `12:4728` | Events / conferences; headline centered in the portal. Dark |
| Grid/Time rings | `12:4711` | Durability, uptime, countdowns; works on accent fields |
| Grid/Isometric depth | `12:4720` | How-it-works, engineering; best in Light |
| Grid/Constellation map | `12:4701` | Community, events; Dark only |
| Grid/Galaxy spiral | `12:4737` | Growth, scale; keep text off the core |
| Grid/Gravity well | `12:4681` | One product/idea at the center |
| Grid/Polar orbit | `12:4691` | Ecosystems, integrations |
| Grid/Golden spiral · Fibonacci modular | `12:4655` `12:4663` | Layout structure for hero/bento |

## Collage kit (page 03)
| Component | id | Variants / props |
|---|---|---|
| Collage/Cutout | `12:5484` | Shape: Porthole, Arch, Torn paper, Stepped, Star, Float · Tone: Mono, Duotone, Halftone. 480×480. Photo on layer "Image". Float = dark grounds only |
| Collage/Block | `12:7203` | Color: Lime, Blue, Violet, Pink, Orange, Lilac, Yellow, Sage. 160×160, resize freely; offset 96 behind a cutout |
| Collage/Label | `12:7148` | Style: Lime, Pink, Lilac, Yellow, White, Outline · `Text#12:128` |
| Collage/Tape | `12:7161` | Color: Sage, Yellow, Lilac, Lime · `Text#12:133` |
| Collage/Ticket | `12:7163` | `Number#12:134`, `Line 1#12:135`, `Line 2#12:136`, `Line 3#12:137` |
| Collage/Stamp | `12:7181` | `Top#12:138`, `Center#12:139`, `Bottom#12:140`; lime/blue signal ink: keep it on the canvas ground, not on a colored block |
| Collage/Paper note | `12:7187` | `Eyebrow#12:141`, `Body#12:142` (≤120 chars) |
| Collage/Pixel steps | `12:7252` | Color: Lime, Pink, Blue, Orange |
| Collage/Orbit | `12:7253` | `Label#12:143` |

## Content blocks (page 07)
`Block/Hero 12:6758`, `Block/Feature grid 12:7125`, `Block/Logo bar 12:7839`, `Block/Testimonial 12:7998`,
`Block/Stats 12:8253`, `Block/CTA 12:10120`, `Block/Blog cards 12:10331`, `Block/Footer 12:10716` —
variants Theme Dark/Light × Graphic On/Off × Viewport Desktop/Mobile (+ CTA Panel Surface/Lime).
Use them for web-page requests (1440 wide), not for social.

## Not in the libraries yet (build with tokens, note it in the report)
- Code window: `k.stack` frame on `color/bg/deep`, `color/border/default` stroke, `radius/md`, title bar on
  `color/bg/surface` with 3 dots (`accent/orange`, `accent/yellow`, `accent/primary`), snippet in `Mono/Code`.
- Speaker card / headshot frame, agenda row, countdown day grid, QR placeholder (page 08 has local versions, not library).
- Layout grids (`Layout/*`) live on page 04 (`12:2054`…`12:2108`) and are not instanced in assets.
