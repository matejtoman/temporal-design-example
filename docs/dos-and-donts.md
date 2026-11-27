# Cosmic Pop: dos and don'ts

A quick checklist for anyone making a Temporal marketing asset, by hand or with the `temporal-asset` agent.
The detail behind each line is in [style-dna.md](style-dna.md), Figma page `04 · Foundations` and its
`08 Rules index` (`75:2391`). Items marked **(draft)** still need a team decision. They are listed at the end.

## Base and texture
| Do | Don't |
|---|---|
| Start dark assets on near-black `#141414` (`color/bg/canvas`, night/900), with panels in `#1E1E1E` (night/800). | Use blue-black backgrounds. Deep Space `#1F203F` is a palette colour, not a background. |
| Put a `Texture/Grain` instance on every asset as the **top layer**, stretched to the full frame: `Mode=Dark` on dark and `Mode=Light` on light. | Use the Figma noise effect or the deprecated `Texture/Noise`. It looks digital, turns into a maze at large sizes and disappears on white. |
| Make light assets on `#F3F8F8` with the holographic image at 40%, a glow and ink text `#171616`. | Use a flat white background with nothing on it. |

## Atmosphere
| Do | Don't |
|---|---|
| Build depth from imagery: `Atmosphere/Starfield`, a corner glow, one hero object (asteroid, planet, moon). | Build flat, vector-only scenes. |
| Let glows sit large and partly off canvas, in the corners, away from the copy. | Put a glow behind the headline or the body text. |
| Blend the engraved asteroid with `Lighten` so its black disappears. | Place the asteroid with a visible black box around it. |
| Use library instances (`Atmosphere/*`, `Mark/*`, `Pixel blocks/*`, `Grid/Node field`). | Copy raw image hashes or redraw library elements by hand. |

## Grid, orbit and marks
| Do | Don't |
|---|---|
| Use thin grid lines (1 px or less) in `color/grid/line` (white 16%), with big cells about ¼ of the height, usually on one side. | Use thick or bright grid lines, or cover the whole canvas with grid. |
| Put small node squares (7×7 at 1600 px) on some intersections in teal, yellow, pink and orange, with teal most often. | Fill every intersection, or use node colours as big fills. |
| Use **one** thin pink orbit arc (`color/orbit`, 1.2 px) across the composition. | Use several orbits, or let the orbit cross the headline or body text. |
| Add white `+` crosshairs at grid corners and a small white square on the orbit. | Scatter marks at random with no grid underneath. |
| Make pixel blocks mostly muted (`block/slate`, `violet`, `rose`) with one or two pops. | Build pixel blocks only from bright colours, or with lime as the main tone. |

## Colour
| Do | Don't |
|---|---|
| Use lime `#CFFF0D` for CTA buttons, tags and the highlight box. | Use lime everywhere, or for grids and small decoration. |
| Use mint `#59FDA0` for the one highlighted word on dark. | Use mint on white, because it fails contrast. |
| Use blue `#444CE7` for category tags (Webinar) with white text (`color/text/on-dark`). | Put dark text on blue or violet (2.6:1). |
| Use semantic tokens (`color/...`) so Dark and Light switch automatically. | Hardcode hex values, or set opacity on a bound paint by hand (use the alpha tokens instead). |

## Typography
| Do | Don't |
|---|---|
| Set headlines large and **Light** (Inter Light now, Aeonik Light later), with slight negative tracking, in near-white. | Set headlines bold and heavy, as in generic SaaS layouts. |
| Highlight **one** word: mint text, or a lime box behind the word with ink text. | Highlight several words, or mix both highlight methods. |
| Set labels in small uppercase Space Mono, letter-spaced, grey `#BCBCBC` or on a lime/blue tag. | Set labels in the sans font, or in sentence case. |
| Keep supporting copy short, regular weight, grey `#BCBCBC`. | Write long body text on busy imagery without a scrim. |
| Use the text styles, including the `Slides/*` set on slides. | Override web styles for slides, or type in sizes outside the scale. |
| Before export, run the Font Swap plugin (Inter → Aeonik) on the frame. | Export finals in Inter. |

## Imagery and collage
| Do | Don't |
|---|---|
| Follow the collage 8-rule recipe (page 03): cut-out imagery, overlapping frames, labels, tape, on the Deck base. | Use a centred stock layout with no grid, orbit or imagery. |
| Keep halftone and duotone treatments consistent within one asset. | Use the lime duotone rocket, lime stamps or hand-drawn node grids (removed in the restyle). |
| On light backgrounds, use the light-friendly collage pieces (torn paper, stepped, arch). | Use Float tone (`Lighten` on black) on light backgrounds, where it doesn't work. |

## Logo
| Do | Don't |
|---|---|
| Use the `Logo/Temporal` component (page 06) or the Brand Hub export. It matches the official temporal.io SVG. | Redraw, retype or stretch the wordmark, or use a stand-in. |
| Colour it with tokens (`color/text/primary` on dark, ink on light). | Recolour it in accent colours. |

Clear space, minimum size and the full list of logo don'ts are **not defined yet**.

## Accessibility (WCAG 2.2 AA)
| Do | Don't |
|---|---|
| Meet 4.5:1 for text under 24 px (under 18.66 px if bold) and 3:1 for large text and meaningful marks. | Ship an asset without running the contrast audit (`figma-plugins/contrast-check`). |
| Put `color/overlay/scrim` behind text that sits on busy imagery. | Rely on colour alone to carry meaning. Add a label or an icon. |
| Keep text at least 12 px on web and social, `Slides/Footer` 18 on slides, and 6 pt in print. | Use tiny mono labels below the minimum. |

## Slides (Google Slides)
| Do | Don't |
|---|---|
| Flatten atmosphere, grid and grain into one background image per layout, and keep text as editable placeholders. | Rebuild the grain or glows from Slides shapes. |
| Give content slides lighter atmosphere than title slides. | Use a title-slide amount of atmosphere behind body text or charts. |

## Not decided yet
- **(draft)** `color/accent/signal` is lime on dark, which contradicts "lime not for small decoration". Keep it, or remap it to mint?
- **(draft)** Colour ratio 70/20/10: per composition or per campaign?
- **(draft)** Blue and violet as large text on dark (3.1 and 4.0:1 at most): allow or ban?
- **(draft)** Button radius: pill (today) or sharp like the cards?
- **(draft)** Collage on light backgrounds: allowed, or dark-only signature?
- **(draft)** Orbit: the signature brand mark, or one element among many?
- **(draft)** Slides: one direction or two, and the page size (1920×1080 or Google's 10×5.625 in)?
- **Missing:** logo clear space and minimum size, tone of voice, motion, print specs, photo licensing, Replay co-branding, social safe zones per platform.
