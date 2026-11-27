# Lead devices: placement recipes that worked

Coordinates are for the frame size named; scale proportionally for other formats. `M` = the format margin
(`formats.json › margin`). Each recipe lists the closest page-08 recipe IDs.

## Grid-led
**Pattern fill + text column + one panel** (EV-07, SO-01). Light or Dark.
- `Pattern/Node grid Fill` (`16:5466`) at 0,0, the variant size that covers the frame (1440×810 covers 1200×627).
- Logo `Auto` at (M, 56). Headline `Headline/H1` width ≈ 42% of W. Meta line `Eyebrow/L` in `color/text/secondary`.
- Right panel: `k.stack` VERTICAL, `color/bg/surface` fill, `color/border/strong` stroke, padding `spacing/xl`,
  rows of 12px marker (`color/accent/signal`) + `Body/M`. Max 4 rows.
- CTA Primary L bottom-left at H − M − 64.

**Portal** (Grid/Wormhole tunnel `12:4728`) for events: scale to frame height, center horizontally,
`Shape/Glow orb` ×2.4 centered behind, a centered stack (Tag → `Display/L` centered → `Body/L`), CTA + Outline tags at the bottom.

## Perspective-led (SO-06, BL-02)
`Grid/Horizon plane` (`12:4672`). Its horizon sits at ≈ 44% of the instance height and its planet arc is centered.
- Put the horizon **below** the text block, and push the arc away from text: for 1200×627 scale to 1800 wide,
  x −20, y 25 (horizon at ≈ 470, arc centered at x ≈ 880 under a `Shape/Glow orb` ×2.6 at (640,120)).
- Text in the sky (tag → `Headline/H1` → `Body/L` ≤ 480 wide), CTA standing on the floor.

## Collage-led (SO-02, EV-06, BL-03)
1 hero cutout + 1–2 supports + 1 block + max 2 stickers (label/stamp/ticket/tape).
- Hero `Collage/Cutout` Porthole/Duotone (480 → rescale to 520–560), upper right third.
- `Collage/Block` resized to ~75% of the hero, offset (+216, +216) and **inserted below** the hero
  (`v.insertChild(v.children.indexOf(hero), block)`).
- Support cutout Stepped/Mono ~260 overlapping the hero's lower-left edge.
- `Collage/Stamp` rotated −12° on the **canvas ground** (not on the block: lime ink on lilac is unreadable).
- `Collage/Label` Lime as a status sticker near the hero ("CFP · OPEN NOW").
- Message stack (eyebrow `color/text/accent` → `Display/L` → `Body/L` ≤ 720 → Primary L) in the lower 40%, left margin.
- Constellation lines and stars from a background grid may cross the body text: check the screenshot.

## Type-led (SO-03)
Accent field + stacked display words. Light mode, field `color/accent/primary` (lime) or `/yellow` / `/pink`.
- All text `color/text/on-light`; one highlight word in `color/accent/blue` via `k.rangeColor` (passes on lime).
- `Display/L Bold` 2–3 lines, Logo `On light`, Button **Secondary** L, `Shape/Pixel/Blocks` bottom-right.
- One big quiet graphic cropped off the right edge: `Grid/Time rings` ×0.85–1.1.

## Stat-led (SO-04, EV-05)
- Dark: `Display/Mega` number in `color/text/accent`, then the headline as `Headline/H2` on **one line**
  (width ≥ 900 at 1600), `Divider/Line` and a byline. `Grid/Time rings` ×1.25 + glow orb cropped right.
- Light/yellow countdown: `Display/Mega` days number, `Headline/H2` label, `Body/L` with the deadline, Secondary CTA.
- Don't repeat the stat word-for-word if space is tight; the number is the hero.
- `Stat block` (`12:2365`) Filled for a secondary stat; set its nested Eyebrow.

## Quote-led (SO-05)
`Quote` (`12:2382`) Layout Large on a pink/sage field (Light) or `Frame/Corner brackets` around a `Quote`-style
text. ≤ 20 words at 1080×1080. Use real, approved quotes only; otherwise mark as placeholder.

## Photo-led (EV-04)
No photo component yet: use a `Collage/Cutout` (Arch or Stepped, Mono tone) and swap its "Image" layer fill
with an `imageHash` copied from an existing image on page 03 `Collage / 02 Source imagery` (12:1785) or the Deck.
Real speaker headshots need to be placed by a designer: say so in the report.

## Engineering / code-led (BL-01)
`Pattern/Node grid Fill` 1920×1080, glow orb ×3 right, title stack in the left half (Tag Blue "Engineering" →
`Headline/H1` → byline `Eyebrow/L`), token-built code window right (see quickref). A real, short snippet
(≤ 9 lines) from the post; highlight comments with `color/text/accent`.
Note: `Mono/Code` is 14 px, which is small on 1600-wide headers; treat the code as texture, the title carries the message.

## Isometric / how-it-works (Light)
`Grid/Isometric depth` scaled to frame width, a `color/bg/canvas` text panel with `color/border/default` stroke
and `spacing/2xl` padding over the left half (keeps the lattice off the text), `Stat block` Filled on the right.

## Format notes
- Blog header 1600×900: keep title, tag and byline inside the centered 1200×627 crop (x 200–1400, y 136–763).
- Stories 1080×1920: nothing important in the top 220 / bottom 260 px.
- Email header 1200×400: text ≥ 24 px (it renders at 50%).
- Slides 1920×1080: `Slides/*` text styles only.
