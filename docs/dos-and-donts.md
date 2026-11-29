# Cosmic Pop: dos and don'ts

A quick checklist for anyone making a Temporal marketing asset, by hand or with the `temporal-asset` agent.
The detail behind each line is in [style-dna.md](style-dna.md), Figma page `04 · Foundations` and its
`08 Rules index` (`75:2391`). Items marked **(draft)** still need a team decision. They are listed at the end.

## Protect the brand (never break these)
These apply to every asset, every format and every partner, with no exceptions for "just this once".

**Logo**
- Use only the official logo files: the `Logo/Temporal` component (page 06) or the Brand Hub export.
- Don't redraw, retype, trace or recreate the logo, and don't make your own version of the mark.
- Don't stretch, squash, skew, rotate or tilt it. Scale it proportionally only.
- Don't change the colours. The logo is only solid white or solid black: white on dark, black (ink) on light. Never lime or any other accent colour, never a gradient or photo fill. Use the `Color` options On dark, On light or Auto. (Rule, 2026-11-29.)
- Don't add effects: no shadow, glow, outline, bevel, blur, grain or texture on the logo.
- Don't change the lockup. Keep the spacing and proportion between mark and wordmark, don't swap the order and don't add a tagline inside it.
- Don't crop it, put it in a shape, or place it on a busy part of an image where it loses contrast.
- **Keep the clear space empty.** Nothing but the ground (the base fill, `Atmosphere/Starfield`, `Atmosphere/Space background` or `Atmosphere/Holographic light`, a glow and the grain) may sit behind the logo or inside its clear space of half the mark height on every side: no grid line or node, orbit, crosshair, pixel block, planet, asteroid, shooting star, collage piece, image, shape, text or second logo. Move or trim the other element, never the logo's margin. (Rule, 2026-11-28.)
- Don't animate, distort or break the logo apart for decoration.

**Font**
- Use the brand fonts only: Aeonik for headlines and copy (Inter is the working stand-in in Figma) and Space Mono for labels.
- Don't swap in another typeface, even one that "looks close".
- Don't stretch, condense, outline or fake bold or italic.
- Don't add drop shadows, 3D or glow effects to type.
- Don't set copy outside the text styles. Use the 31 styles, including the `Slides/*` set and the `Mono/Code *` sizes.

**Ziggy (mascot)**
- Use Ziggy **only in the Community / DevRel register** (see "Two registers" below). Never put Ziggy in an Enterprise asset.
- Use only the approved Ziggy renders on Figma page `04 · Foundations › 11 Ziggy` (approved by the team on 2026-11-28, Q20). Place them as they are.
- Don't redraw or restyle Ziggy: no other illustration style, new 3D render, pixel art, AI-generated pose or "inspired by" lookalike. New poses go to the brand team first.
- Don't show Ziggy damaged, broken, glitched, distorted, melting, injured, sad or scared.
- Don't change Ziggy's proportions or colours, and don't add or remove features.
- Don't put Ziggy in costumes, props or poses the brand team hasn't approved, or with other brands' mascots.
- Don't use Ziggy for anything negative, political or as a joke at someone's expense.
- Don't apply Cosmic Pop treatments to Ziggy: no grain, halftone or duotone, and no cut-outs in collages.
- Keep Ziggy whole and unobstructed. Don't crop Ziggy at the head or hide them behind text.

**Colour**
- Use only brand colours: the palette and night scale on page `04 · Foundations`, used through the `color/...` tokens. That rule covers every pixel, including text, shapes, gradients, glows, icons, charts and backgrounds.
- Don't use colours that aren't in the palette: no "close enough" shades, no picker colours, no default Figma blue, no red/green traffic-light colours for charts.
- Don't use gradients you made yourself. Use the library glows (`Atmosphere/Glow *`) or gradients whose every stop is a brand token.
- Make photos and screenshots fit the palette: use the mono, duotone or halftone treatments from page 03, or choose images that already sit in the palette. Watch out for AI-generated imagery, which usually brings colours of its own.
- Third-party logos (customers, partners) appear in white or ink only, never in their own brand colours, and only with approval.
- The contrast audit and the asset lint flag colour that isn't bound to a token. Treat a flag as an error, not a warning.

**Co-branding** (Replay, partners, customers)
- Put the Temporal logo first, then a × in the middle, then the second logo. Both logos are the same visual height, with clear space around each.
- Don't merge the two logos into one mark, and don't put the partner logo first.

**Name and claims**
- Write "Temporal", with a capital T, as a single word.
- Don't change, abbreviate or pluralise the name, and don't use it as a verb.
- Don't make up product claims, numbers or customer quotes. Use only approved copy and real data.

## Design rules
- **One message per asset.** One headline, one supporting line, and as many CTAs as the channel allows (see the next section).
- **One focal point.** Choose a hero object or a big headline, not both at full strength.
- **Clear hierarchy.** Order is headline, then support, then label or CTA. Each level is clearly smaller or quieter than the one above.
- **Align to the grid.** Every text block and image edge sits on the layout grid. Use the outer margins of 96 px on web, 128 px on slides and 64 px on social.
- **Keep copy in the safe area.** Keep text and the logo out of platform UI zones. On stories, that's 250 px at the top and the bottom.
- **Sharp corners, no pills.** Cards, panels, image frames and every UI control use `radius/none`, like temporal.io: buttons, switches, segmented pickers, inputs, selects, sliders and tags. The one pill exception is status chips, the small state labels such as Missing, Draft, Defined, New, Pass and Fail (`radius/full`). Status dots, avatars and decorative shapes (glows, orbits) are round.
- **Logo placement.** One logo per asset, usually in a top or bottom corner, with clear space of at least half the mark height on every side. That space and the area behind the logo hold only the ground (see Protect the brand › Logo).
- **Text sits on clean ground.** Nothing may sit behind or across a line of text where it hurts reading. Behind text there is only the ground (base fill, starfield, space background, holographic light, grain) and, at most, the hairline grid with its small nodes. Keep orbits, crosshairs, pixel blocks, planets, asteroids, shooting stars, comet glows, constellation dots, collage pieces, photos, code windows and other text out of every text box. If text has to sit on imagery, put a `color/overlay/scrim` or a solid panel behind it and pass the contrast audit. (Rule, 2026-11-28.)
- **Consistent left edge.** Default to left-aligned text. Centre it only on single-line titles and closing slides.
- **Short lines.** Headlines are 2 to 3 lines at most. Body text is 45 to 75 characters per line, and no more than 3 lines on social.
- **Leave breathing room.** Keep at least a third of the canvas calm: dark ground, starfield or grid only.
- **Layer order is fixed.** Paint atmosphere first, then glow, structure, orbit, imagery and grain, then the content (panels, cards, copy) and pixel blocks. Grain never sits on a text box.
- **Use few elements.** One hero object, one orbit, one or two glows and a few nodes. Leave something out if in doubt.
- **Keep the format consistent.** In a campaign, keep the same accent colour, highlight method and layout across all sizes.
- **Use real content.** Use no lorem ipsum and no placeholder faces in anything that ships.
- **Check before export.** Run the contrast audit, the Font Swap plugin (Inter → Aeonik) and a screenshot review at 100%.

## Channel rules: what belongs where
A CTA button only makes sense where people can click it. On an image inside a feed, the click is the post itself, so the call to action goes in the post copy.

| Channel | CTA button in the design | Rules |
|---|---|---|
| **Web banner / display ad** | **Exactly one** | Short headline (about 6 words), logo, one button. No body paragraph, no second link. |
| **Social share card** (Open Graph image for a web page, 1200×627 / 1200×630) | **One** | It's what people see when a Temporal page is shared. It isn't a social post. Logo, short message, one CTA. The platform shows the page title under it, so don't repeat it word for word. |
| **Web hero / landing section** | **One primary**, plus an optional text link | The button says what happens next ("Start free", "Register"). |
| **Social posts**: LinkedIn, X, Instagram, Facebook feed posts (square, portrait, landscape) and **profile covers** (1584×396, 1500×500) | **None** | The CTA goes in the post copy or the platform's link preview. No fake buttons, no "click here", no long URLs in the image. |
| **Stories** (1080×1920) | **None drawn** | Leave the bottom 250 px free for the platform's link sticker, and keep text out of the top 250 px. |
| **Event social** (speaker card, countdown, agenda) | **None** | Show the facts instead: date, time with time zone, place, speaker. Put the registration link in the post. |
| **Email header** | **None** | The button lives in the email body as HTML. Images can be blocked, so the header can't be the only place the message is. |
| **Blog header** | **None** | The page already shows the title. Keep the image text short or leave it out. |
| **Slides** | **Only on the closing slide** | One idea per slide. The closing slide can carry one next step or URL. |
| **One-pager / print** | **One**, as a short URL or a QR code | People can't click paper. Spell out the URL (`temporal.io/...`) and add a QR code only if it is tested. |
| **Stage backdrop, signage, badges** | **None** | They're read from a distance: big text, few words, no small print, no QR codes on a stage backdrop. |
| **Markdown version of a web page** (MACHINE view, `.md` URL, `Accept: text/markdown`) **(draft)** | **None drawn**, CTAs are link text | Same content as text: nav in `<!-- nav -->`, frontmatter, one H1, padded tables, `[x]` filters, tagged code fences, the "For agents" line. No emoji, grain or images in the `.md`; the ASCII illustration and the HUMAN / MACHINE toggle live only in the MACHINE view. Full rules in [markdown.md](markdown.md). |

## Keep the theme: one world per asset
Cosmic Pop is a **space** world. Every element in an asset has to belong to it.
- **Do** use objects from that world, drawn in the brand's own geometric or engraved style: stars, planets, moons, asteroids, comets, orbits and the brand marks (grid, nodes, pixel blocks). Don't use real space photography (NASA-style photos of astronauts, rockets, satellites or the moon); it's retired (see Deprecated).
- **Do** include product proof when the message needs it, such as a code window, a workflow diagram or a UI screenshot. Frame it as part of the scene (mission control), not as a random object on top.
- **Don't** mix in elements from other worlds: beaches, food, office stock photos, sports, cartoon animals, holiday clip art, emoji, 3D icons from other icon sets, generic AI-generated objects.
- **Don't** mix metaphors in one asset, for example a rocket plus a lighthouse plus a puzzle piece. Choose one space metaphor and carry it through.
- **Seasonal or partner themes** (holidays, Replay, a partner logo) are shown through the space world, for example a glow in the partner's colour or a constellation shaped like the date, never by switching worlds. Ziggy follows the brand team's own rules (see above).
- If an idea needs an object from outside the space world to make sense, choose a different idea.

## Two registers: Enterprise and Community / DevRel
Temporal speaks in two registers inside the same Cosmic Pop world (decided 2026-11-28, Figma annotation on `04 · Foundations › 00 Overview`). The full note is Figma frame `04 · Foundations › 10 Brand registers`; the example pair is `08 · Applications › 05 Registers` (`111:2009`).

| | **Enterprise** (default) | **Community / DevRel** |
|---|---|---|
| Use for | Product, platform and solution marketing, webinars, case studies, one-pagers, sales and partner material, paid ads, analyst and press, the web | Meetups, Replay and other developer events, OSS and contributor programmes, hackathons, community newsletters and social, developer-advocate content, swag |
| Feel | Calm, confident, precise | Fun, whimsical, bold. Still Temporal |
| Colour | 70 / 20 / 10, one accent per asset | Same brand palette, no new colours. Up to three pops per asset, about 60 / 25 / 15 **(draft)** |
| Accents | One highlighted word, one or two glows, small pixel blocks and nodes | Bigger accents: larger highlight boxes, `Pixel blocks/*` up to 2×, two stronger glows, more node colours **(draft)** |
| Composition | On the grid, straight, one focal point, at least a third of the canvas calm | Collage-led and playful: overlaps, tilts of 3 to 8° **(draft)**, tickets, labels. Still one message and one headline |
| Collage | Sparing: one geometric collage piece at most (a `Collage/Block` alone or with an image tile) | Encouraged: the `Collage/*` kit from page 03 |
| Signature traits | The Deck moves only: thin grid, nodes, one orbit, `Pixel blocks/*` stepped bars | Signature traits, from the `Community` reference frame on page `00 · References` (`102:2741`): 8-bit pixel shapes (pixel rings, brackets, chevrons), colour-stripe barcodes, dot-matrix squares, scattered small colour squares, photo cut-outs in tilted cards on a glowing orbit ring with pink / violet haze, and mono prompt labels such as `REPL >>`. **8-bit pixel shapes and stripe barcodes are Community only** |
| Ziggy | **Never** | Allowed, only here, only the approved renders (`04 · Foundations › 11 Ziggy`) |

- **Same in both:** one space world, brand colours through tokens only, the logo, type and Ziggy protection rules, one message per asset, the channel CTA rules, `Texture/Grain` under the content, WCAG 2.2 AA.
- **How to pick:** ask who the asset speaks to. Developers as a community (an event, a meetup, open source, contributors, a DevRel programme) → Community / DevRel. Buyers, teams and organisations (product, platform, sales, press) → Enterprise. If unsure, Enterprise.
- **Pixel shapes vs pixel blocks.** The Deck's `Pixel blocks/*` (stepped bars, edge stack, timeline, corner light) stay in both registers. The 8-bit pixel shapes (rings, brackets, chevrons) and the colour-stripe barcodes are Community / DevRel only: never put them in an Enterprise asset.
- **Community can, it doesn't have to.** An Enterprise-level asset is still correct in the Community register. The reverse isn't: no collage-heavy, multi-pop or Ziggy assets in Enterprise.
- Name the register on every asset: in a frame or variant name (`· Community` / `· Enterprise`), in the recipe (`register` in `skills/temporal-asset/catalog/recipes.json`) and on page 08 (the register tag above each recipe card).

## Common mistakes to avoid
These are easy to make when you're not a designer, or when you ask an AI to "make it pop".
- **Don't fill empty space.** Empty dark space is part of the look. Don't add text, icons or decorations because "it feels empty".
- **Don't add more copy.** If the message doesn't fit in a headline and one line, the asset is the wrong format. Move the rest to the post copy, the page or the email.
- **Keep the 70 / 20 / 10 colour ratio per composition.** About 70% base, 20% supporting colour and 10% accent. Community / DevRel can go to about 60 / 25 / 15 (draft).
- **Don't use more than one accent colour in Enterprise.** Use one accent per asset (lime, mint, blue, pink…), plus the small node colours. Community / DevRel assets can use up to three pops from the palette (see "Two registers").
- **Don't write headlines in ALL CAPS** and don't use exclamation marks. Caps are only for the small mono labels.
- **Don't put emoji, hashtags or @handles in the image.** They belong in the post copy.
- **Don't place text over faces** or over the busiest part of an image.
- **Don't stretch or squash photos** or low-resolution screenshots. Crop them instead, and export at 2× for social and web.
- **Don't put the logo twice**, and don't add a partner logo without approval.
- **Always write event times with a time zone** (for example "10:00 PT / 18:00 GMT"). Temporal's audience is global.
- **Don't use stock-photo clichés**: handshakes, people pointing at screens, glowing brains, padlocks, binary rain.
- **Don't just scale one design to every format.** Build each format from its layout, with the same message, accent and hero.
- **Ask, don't guess.** If the facts aren't there (date, speaker, URL), leave a clearly marked placeholder and ask. Don't invent them.

## Base and texture
| Do | Don't |
|---|---|
| Start dark assets on near-black `#141414` (`color/bg/canvas`, night/900), with panels in `#1E1E1E` (night/800). | Use blue-black backgrounds. Deep Space `#1F203F` is a palette colour, not a background. |
| Put a `Texture/Grain` instance on every asset, full frame, **under the content layer**: `Mode=Dark` on dark and `Mode=Light` on light. Cards, panels, inputs and other text boxes stay clean. Keep the instance at 100%: the component carries the grain strength (Dark at 50% of the old values since 2026-11-28, Light noise 6%). | Use the Figma noise effect or the deprecated `Texture/Noise`. It looks digital, turns into a maze at large sizes and disappears on white. Don't raise the grain back up: the dirty, noisy look was toned down on 2026-11-28. |
| Make light assets on `#F3F8F8` with the holographic image at 40%, a glow and ink text `#171616`. | Use a flat white background with nothing on it. |

## Atmosphere
| Do | Don't |
|---|---|
| Build depth from imagery: `Atmosphere/Starfield`, a corner glow, one hero object (`Atmosphere/Asteroid`), or no hero at all. Vary the sky: pick a different `Atmosphere/Starfield` Version (Deck, Nebula warm, Nebula warm mirrored, Deep field cool, Nebula violet, Nebula teal) or `Atmosphere/Space background` Tone (Warm, Cool, Violet, Teal, Rose) per asset in a campaign, so the sky never repeats. | Build flat, vector-only scenes, or use the same sky on every asset of a campaign. |
| Let glows sit large and partly off canvas, in the corners, away from the copy. | Put a glow behind the headline or the body text. |
| Blend the engraved asteroid with `Lighten` so its black disappears. | Place the asteroid with a visible black box around it. |
| Use library instances (`Atmosphere/*`, `Mark/*`, `Pixel blocks/*`, `Grid/Node field`). | Copy raw image hashes or redraw library elements by hand. |

## Grid, orbit and marks
| Do | Don't |
|---|---|
| Use thin grid lines (1 px or less) in `color/grid/line` (white 16%), with big cells about ¼ of the height, usually on one side. | Use thick or bright grid lines, or cover the whole canvas with grid. |
| Build grids from space-world geometry: wormhole tunnel, gravity well, polar orbit, time rings, horizon plane, constellation map, node field. Prefer the spatial ones, in that order (wormhole tunnel first). The flat `Grid/Node field` is no longer the default; keep it for the Deck-cover "grid-led" look. (Rule, 2026-11-29.) | Use golden-ratio, golden-spiral, golden-angle or Fibonacci constructions, spiral grids, or isometric blocks and cubes (retired 2026-11-28, see Deprecated). |
| Keep grid lines and nodes out of the logo's clear space: start the grid beyond it or trim the lines. | Let a grid line, node or crosshair run through or beside the logo. |
| Nodes are optional. Every `Grid/*` component has a `Nodes` property (default on); use Nodes off often, especially behind text. When on, put small node squares (7×7 at 1600 px) on some intersections in teal, yellow, pink and orange, with teal most often. (Rule, 2026-11-29.) | Fill every intersection, use node colours as big fills, or use a node to carry meaning (as the only marker of a step or status). On light backgrounds teal nodes are too faint for that. |
| Use at most **one** thin orbit arc (`color/orbit`, 1.2 px) across the composition, when it helps. Make it large and cropped by the canvas edge, seen from the side, as in Horizon plane, Gravity well and Polar orbit. It is one element among many, not a signature mark. | Draw a small, complete ellipse in the middle of a grid, use several orbits, or let the orbit cross the headline or body text (hide the `Lines / orbit` layer in the instance if it would). (Rule, 2026-11-29.) |
| Choose the orbit highlight colour from the accent tokens (`color/accent/lilac`, `sage`, `blue`, `violet`, `pink` as default) or a subtle white (`color/border/strong`). One highlight colour per asset. Examples: Figma page 02, frame `Grid / 00b Highlight colours & node options` (`173:437`). | Mix several highlight colours in one asset, or always default to pink. (Rule, 2026-11-29.) |
| When a full-canvas grid is used, place it inside a clipping frame named `Grid · clear of logo` that starts below (or ends above) the logo's clear space. | Let a grid line run behind the logo. |
| Add white `+` crosshairs at grid corners and a small white square on the orbit. | Scatter marks at random with no grid underneath. |
| Make pixel blocks mostly muted (`block/slate`, `violet`, `rose`) with one or two pops. | Build pixel blocks only from bright colours, or with lime as the main tone. |

## Rail, glyphs, schematics and people overlay
Added 2026-11-28 from the references on Figma page `00 · References`. Components are in `05 · Graphic elements › GFX / 09 Reference elements`.

| Do | Don't |
|---|---|
| Frame key visuals, slides and booth panels with `Frame/Rail`: inset hairline, ruler ticks, a mono side rail and the 4-square legend. Put the real `Logo/Temporal` mark in its slot. | Draw the rail by hand, or put a redrawn or dotted logomark in the slot. |
| Use the line glyphs (`Glyph/Layer stack`, `Crossed orbits`, `Crosshair cluster`, `Starburst`) in white hairline, one or two per asset. | Fill glyphs with colour, mix them with flat `Shape/*` illustrations in one scene, or use `Glyph/Crossed orbits` as a logo. |
| Put `Atmosphere/Etched horizon` on the bottom edge, cropped so only the ridge shows, under the content. | Let the terrain run behind the headline or body text. |
| Use `Atmosphere/Comet glow` once per composition as a motion accent. | Use several comets, or put one behind text. |
| Use `Texture/Code` as atmosphere: real, harmless code at 70% white with no window chrome. | Use texture code where people need to read code (use a code snippet), or show secrets, keys or customer data. |
| Explain the product with the schematic kit: one `Schematic/Label` top-left, hairline geometry, `Schematic/Square` markers, `Schematic/Sample tag` leaders and `Schematic/Coordinate` values. | Let a square's colour carry meaning, or put more than one label chip in a diagram. |
| Put graphics around and behind people with `Overlay/People grid`, over the untouched photo, with a dark scrim under the title. Keep the face clear. | Cut people out, recolour the photo, or put node squares or lines across the face. |
| Use the dotted logomark (reference Concept 02) only as a loading or build-up animation that ends on the official logo. | Export, print or place the dotted version as a static logo. |

## Colour
| Do | Don't |
|---|---|
| Use lime `#CFFF0D` for CTA buttons, tags and the highlight box. Small accents (lines, markers, stat rules) use `color/accent/signal`: mint on dark, blue on light. | Use lime everywhere, or for grids and small decoration. |
| Use mint `#59FDA0` for the one highlighted word on dark. | Use mint on white, because it fails contrast. |
| Use blue `#444CE7` for category tags (Webinar) with white text (`color/text/on-dark`). | Put dark text on blue or violet (2.6:1), or use blue or violet as text on dark below 24 px. |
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
| Follow the collage 8-rule recipe (page 03): geometric pieces (colour blocks, an asteroid hero or an image tile, tickets, labels, pixel steps) on the Deck base. | Use cut-out shapes (torn paper, porthole, arch, star), cartoon pieces, real space or astronaut photos, or a centred stock layout with no grid, orbit or imagery. |
| Keep halftone and duotone treatments consistent within one asset. | Use the lime duotone rocket, lime stamps or hand-drawn node grids (removed in the restyle). |
| Collage is allowed on light backgrounds (Q11): use the same geometric pieces, for example a `Collage/Block` alone or with an image tile. | Use `Lighten` imagery on black on light backgrounds, where it doesn't work. |

## Logo
| Do | Don't |
|---|---|
| Use the `Logo/Temporal` component (page 06) or the Brand Hub export. It matches the official temporal.io SVG. | Redraw, retype or stretch the wordmark, or use a stand-in. |
| Use `Logo/Temporal` Color = On dark (white, `color/text/on-dark`), On light (black, `color/text/on-light`) or Auto (`color/text/primary`, flips with mode). | Recolour it: no lime mark, no other colour, no gradient. The logo is only solid white or solid black. (Rule, 2026-11-29.) |

Clear space is half the mark height on every side, and it stays empty: only the ground sits behind the logo and inside that space, never a grid line, node, orbit or any other graphic element (rule, 2026-11-28). The minimum size is 96 px for the full logo and 24 px for the mark (decided 2026-11-28, Q21). The full logo rules are listed under "Protect the brand" above.

## Accessibility (WCAG 2.2 AA)
| Do | Don't |
|---|---|
| Meet 4.5:1 for text under 24 px (under 18.66 px if bold) and 3:1 for large text and meaningful marks. | Ship an asset without running the contrast audit (`figma-plugins/contrast-check`). |
| Put `color/overlay/scrim` behind text that sits on busy imagery. | Rely on colour alone to carry meaning. Add a label or an icon. |
| Keep text at least 12 px on web and social, `Slides/Footer` 18 on slides, and 6 pt in print. | Use tiny mono labels below the minimum. |

## Code snippets
Code is a big part of Temporal's identity: slides, social posts, booths and blog headers. Use the `Code snippet` component (page `06 · Components`, `Components / 09 Code snippets`); examples are on page 08 (`Applications / 06 Code snippets`).

| Do | Don't |
|---|---|
| Show **real, compilable code**: an excerpt from a file that compiles against the current Temporal SDK (Go, Java, TypeScript, Python, .NET). Keep the SDK's real names (`workflow.ExecuteActivity`, `proxyActivities`, `@workflow.defn`). | Use pseudo-code, invented APIs, lorem ipsum or code that wouldn't compile. |
| Keep it short. Max lines × characters per line: **Web 24 × 80**, **Slide 16 × 72**, **Social 12 × 46**, **Booth / large print 8 × 40**. Cut to the lines that make the point. | Shrink the type to fit more code, or let lines run off the window. |
| Highlight **one to three lines** (Highlights › Line NN › State=On) and say in the headline what they show. | Highlight half the snippet, or use the highlight as decoration. |
| Name the language in the tab (Language property). | Add language or framework logos to the window. Third-party logos follow the white-or-ink rule. |
| Colour code only through the `color/code/*` tokens (the helper `skills/temporal-asset/scripts/code-snippet.figma.js` does it). They are mapped to brand colours and pass AA in Dark and Light. | Pick syntax colours by hand or paste a screenshot of an editor theme (VS Code, GitHub). |
| Use obvious placeholders such as `YOUR_NAMESPACE` when the code needs a value. | Show **secrets or real values**: API keys, tokens, passwords, certificates, real hostnames, namespaces, account IDs or customer names. |
| Keep the window sharp (`radius/none`) with its 1 px `color/code/border`, and use one code window per asset, framed as product proof in the space scene. | Round the corners, add a drop shadow or glow, put grain on the window, or stack several windows. |
| Use Theme=Light on light assets and Theme=Dark on dark ones. | Put a Dark window on a Light asset as a "contrast" effect. |

## Slides (Google Slides)
| Do | Don't |
|---|---|
| Flatten atmosphere, grid and grain into one background image per layout, and keep text as editable placeholders. | Rebuild the grain or glows from Slides shapes. |
| Give content slides lighter atmosphere than title slides. | Use a title-slide amount of atmosphere behind body text or charts. |

## Deprecated
Elements and patterns the team has retired. Don't use them, and replace any you find. Each entry has the date, what to use instead, and its changelog row in [figma-changelog.md](figma-changelog.md).

| Retired | Since | Use instead |
|---|---|---|
| `Texture/Noise` effect style | 2026-11-27 | `Texture/Grain` |
| `Collage/Cutout`, every shape (torn paper, porthole, arch, star, float, stepped) and tone | 2026-11-28 | Geometric collage: `Collage/Block` with `Atmosphere/Asteroid` or an image tile; `Collage/Treatment` tiles for people photos. The set is deleted from Figma (no instance left). [Changelog](figma-changelog.md) |
| `Collage/Paper note` (torn-edge note) | 2026-11-28 | `Collage/Ticket` or a mono `Collage/Label` |
| Real astronaut imagery, including `Source / AI · Astronaut EVA` | 2026-11-28 | Engraved or geometric space objects (`Atmosphere/*`, `Shape/*`) |
| Real space photos: the six AI NASA-style source photos (astronaut, rocket launch, moon surface + lander, ringed planet, satellite, mission control dish) | 2026-11-28 | The engraved deck imagery: `Atmosphere/Starfield`, `Atmosphere/Asteroid`, moon surface strip. `Atmosphere/Starfield` is stylised and stays (team decision). |
| Cartoon cut-out pieces in collage, and the round `2027` stamp on the C05 poster | 2026-11-28 | Geometric pieces only (blocks, labels, tickets, pixel steps) |
| `Collage/Tape` (zig-zag sticker tape) and `Collage/Stamp` (round badge) | 2026-11-28 | `Collage/Label`, `Collage/Ticket` or a `Collage/Block`. Decided by the team. |
| `Grid/Golden spiral` (golden rectangle with a quarter-arc spiral, `12:4655`) and every golden-ratio (1:1.618) or golden-spiral construction | 2026-11-28 | `Grid/Node field`, or `Grid/Polar orbit` / `Grid/Time rings` for a round shape. Changelog: [figma-changelog.md](figma-changelog.md) rows 2026-11-28 "Deprecated". |
| `Grid/Fibonacci modular` (Fibonacci columns and rows with a growth curve, `12:4663`) and any Fibonacci sequence layout | 2026-11-28 | `Grid/Node field` for bento and one-pager structure |
| `Grid/Isometric depth` (isometric lattice with outlined cubes, `12:4720`) and isometric blocks or cubes anywhere | 2026-11-28 | `Grid/Node field`, or `Grid/Horizon plane` for depth. Isometric blocks don't read as space. |
| `Grid/Galaxy spiral` (golden-angle 137.5° star field with a spiral arm, `12:4737`) | 2026-11-28 | `Grid/Constellation map` or `Grid/Node field` with `Atmosphere/Starfield`. Retired with the golden ratio; the golden angle is derived from it. |
| `Atmosphere/Planet` (the moon with pink rim light, `39:2658`) and every instance of it. Team note: "this planet is not looking good, remove from visuals". | 2026-11-29 | `Atmosphere/Asteroid` (engraved) as the hero object, or a `Collage/Block` alone or with an image tile, or no hero. The small moon inside the starfield photo stays (it is part of the Deck image). The older flat `Shape/Planet/*` and `Shape/Ringed planet` stay "off-style"; don't recommend planets as a hero. [Changelog](figma-changelog.md) |
| `Logo/Temporal` Color = Accent (the lime mark) and any logo in a colour other than solid white or black | 2026-11-29 | Color = On dark, On light or Auto. Team note: "temporal logo should never change color its always just full white or full black". [Changelog](figma-changelog.md) |
| Dark grain at the old strength (dust 35%, tile 80%, or the instance at 70% of those) and Light noise at 10% | 2026-11-28 | `Texture/Grain` as it is now (Dark at 50% of the old values, Light 6%), instance at 100% |

## Not decided yet
The full list, with recommendations and IDs to answer by, is in [open-questions.md](open-questions.md).
- **Draft (Q31):** the Community / DevRel limits (up to three pops, about 60 / 25 / 15, Pixel blocks up to 2×, tilts of 3 to 8°). The two registers and "Ziggy only in Community / DevRel" are decided.
- **Draft:** the Markdown rules in [markdown.md](markdown.md): MACHINE view link colour and mono font, the ASCII conversion tool, optional frontmatter fields and product tag slugs.
- **Missing:** tone of voice, motion, photo licensing, final print specs (printer and proof), social sizes and safe zones per platform.
- **Draft:** the dotted logomark (reference Concept 02) as a loading or build-up animation only. Confirm with the Temporal brand team before it ships.
- **Draft:** the people overlay keeps sharp corners on thumbnails, although the reference shows rounded ones (sharp-corner rule, Q10).
