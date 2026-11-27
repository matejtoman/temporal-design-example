# Components + content blocks (pages 06 and 07): hand-over (iteration 3)

## Iteration 3: Deck restyle (style-dna.md)
- **Components (edited in place, IDs unchanged):**
  - Button: sharp, Space Mono uppercase label (Eyebrow/S for M, /L for L). Primary is lime with an ink label; Secondary is a hairline outline; Ghost is a #1E1E1E panel.
  - Tag: square, with a mono marker ("■ WEBINAR") and a new `Show marker` prop.
  - Card, Stat, Quote: #1E1E1E panels with a hairline `border/default` and no radius.
    - Feature icon: mint glyph on an outlined tile.
    - Event card: dark date band.
    - Resource card: night cover with grid, nodes and an `Atmosphere/Planet`.
    - Stat Line: `grid/line` rule plus a teal `Mark/Node`.
    - Quote mark: mint (`accent/highlight`).
- **Blocks:** each variant now has a `Graphic` layer (bottom) and a `Texture/Grain` instance (top, Dark or Light mode). Recipe:
  - **Dark + Graphic On:** `Atmosphere/Starfield` (full size), `Glow warm` and/or `Glow cool`, `Grid/Node field` (desktop at native size; mobile at 0.5×, x −330), `Mark/Orbit arc`, plus `Asteroid`/`Planet`/`Shooting star` where they fit, and 2 crosshairs.
  - **Light + Graphic On:** `Atmosphere/Holographic light`, `Grid/Node field`, `Pixel blocks/Corner light` + `Edge stack`, and a crosshair.
  - **Graphic Off:** a thin `grid/line` grid on the right 60% (135px cells desktop, 78px mobile) plus grain.
  - **Block/CTA:** the scene lives inside `Panel`. The Lime panel gets `Pixel blocks/Stepped bars` + `Corner light`, with Dark grain on the colour.
  - **Headlines:** one word in `color/accent/highlight` (mint on dark, blue on light): Hero "invincible", Feature "every", Stats "cosmic", CTA "keeps running", Blog "cosmos".
  - **Eyebrows:** block eyebrows switched to Muted grey with no marker, like the Deck labels.
- **WCAG 2.2 AA:** page 06 has 200 pass / 0 fail / 0 check; page 07 has 895 pass / 0 fail / 0 check.
  - The audit can't see the image layers inside `Graphic` (it measures against the canvas).
  - Text over the glows was checked by eye. The weakest spot is the grey body copy over the warm glow in Hero Dark/On (desktop and mobile).

## Iteration 2 (still current)

These are pages 06 and 07 of Figma file GnCOLptVmEvva3lS6BU3rT. All IDs below are component sets unless marked otherwise.

## Page 06 · Components (10:97)
- **Logo/Temporal 16:3252** (official logo, frame `Components / 00b Logo` 16:3253). Type: Full / Mark only. Color: On dark
  (`color/text/on-dark`), On light (`color/text/on-light`), Accent (lime mark + white wordmark) and Auto (`color/text/primary`,
  flips with the Color mode; nav and footer use this one). It was traced from the Deck vector 5:41289, so verify it against the official SVG.
  Variant IDs: Full: On dark 16:3232, On light 16:3235, Accent 16:3238, Auto 16:3241. Mark only: 16:3244, 16:3246, 16:3248, 16:3250.
- Icon/* (all bound to `icon/md`): Arrow right 12:1592, Arrow up right 12:1594, Plus 12:1596, Play 12:1598, Download 12:1600, Menu 16:14307
- Button 12:1640: Style Primary/Secondary/Ghost/Link × Size M/L. Props: Label, Show icon, Icon (swap). Icon size `icon/sm` (M) or `icon/md` (L)
- Tag 12:1664: 8 accent colors + Outline. Text uses `color/text/on-dark` (blue, violet) or `color/text/on-light` (the others)
- Eyebrow 12:1677: Tone Accent/Muted × Size L/S. The marker uses `color/accent/signal`
- Card 12:2347: Type Feature/Blog/Event/Resource. Stat block 12:2365: Line/Filled; the line uses `accent/signal` + `stroke/heavy`
- Quote 12:2382: Layout Large/Card. Logo (6 placeholder customers) 12:2846. Logo wall 12:2924: Row/Grid
- Nav bar 12:2981: Style Solid/Transparent × Viewport Desktop/Mobile (Mobile = logo + menu icon)
- Footer/Link column 12:2982, Footer/Newsletter 12:2989, Footer/Bottom bar 12:2999 (single components)
- `_Deprecated/Brand wordmark placeholder` 12:2930 is no longer used on 06/07. Delete it once no other page uses it.

## Page 07 · Content blocks (10:98)
Every block has Theme Dark/Light × Graphic On/Off × Viewport Desktop (1440) / Mobile (390):
Block/Hero 12:6758, Block/Feature grid 12:7125, Block/Logo bar 12:7839, Block/Testimonial 12:7998,
Block/Stats 12:8253, Block/CTA 12:10120 (+ Panel Surface/Lime), Block/Blog cards 12:10331, Block/Footer 12:10716.

## Tokens and accessibility
- All strokes are bound to `stroke/*` and all icon sizes to `icon/*`. `on-accent` was replaced by `text/on-light`.
- The resource-card grid lines use `color/overlay/medium`.
- **Still hand-set:** the layer opacity on graphic-layer pattern instances (0.4–0.7). This is layer opacity, not paint opacity, so the color overlay tokens can't replace it.
- WCAG 2.2 AA audit: page 06 has 200 pass, 0 fail, 0 check; page 07 has 895 pass, 0 fail, 0 check.

## Dependencies
The graphic layers are instances from page 05: Pattern/Star field, Crosshair grid, Dot matrix and Shape/* (planets, ringed planet, glow orb,
wireframe sphere, orbit ellipse, orbit mark, sparkle, twinkle, arc half, comet). Don't delete or rename them.
