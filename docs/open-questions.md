# Open questions

Decisions the team needs to make. Each question has a recommendation; answer with the ID (for example "Q03: B").
When a question is answered, the answer goes into the right doc or token, and the question moves to **Answered** at the bottom.

## Still open
- **Q26 · Aeonik.** Aeonik is the brand typeface; Figma and the Brand Hub use Inter as a stand-in today. Two things to settle:
  - **Web licence:** the Aeonik licence Temporal owns may cover design apps only. Showing it on a website (the Brand Hub, temporal.io) needs a web-font licence. Does Temporal have one, or should the Brand Hub stay on Inter?
  - **The switch in Figma:** once Aeonik is installed on the designer's computer, someone runs the Font Swap plugin (`figma-plugins/font-swap`, Inter → Aeonik) on the text styles once, and every asset follows. Who should do it, and when?
- **Q31 · Community / DevRel limits.** The two registers and "Ziggy only in Community / DevRel" are decided (2026-11-28). The Community limits are drafts: up to three accent pops per asset, about 60 / 25 / 15, `Pixel blocks/*` up to 2×, tilts of 3 to 8° on collage pieces. Recommendation: keep them and review after the first real community assets.

## Waiting for input
- **Q17 · Print profile.** It depends on where each job is printed: US printers use GRACoL 2006, European ones FOGRA39. Both sets of values are in `tokens/print.md`; pick per job.
- **Q19 · Printer.** Not decided yet. Needed for a proof and the ink limit.
- **Q22 · Tone of voice.** Not yet.
- **Q23 · Motion.** Not yet.
- **Q24 · Photo licensing.** To be decided.
- **Q27 · Old slide template.** To be decided.
- **Q29 · Illustrator connector.** Later.

## Answered
Answered 2026-11-28 unless a date says otherwise.
- **Q20 · Ziggy** → the 3D renders from page `00 · References` are approved. They live on `04 · Foundations › 11 Ziggy`; use them as they are, only in the Community / DevRel register. New poses go to the brand team first.
- **Collage tape and stamp** → retired (`Collage/Tape`, `Collage/Stamp`); use labels, tickets and blocks.
- **Starfield and "no real space photos"** → the Deck starfield is stylised and stays. The ban covers photo-real images only.
- **Q01 · Signal colour** → B: `color/accent/signal` is mint on dark (blue on light). Lime stays for CTAs, tags and the highlight box.
- **Q02 · Duplicate colours** → merge: `brand/orbit-pink` into `brand/supernova-pink`, `alpha/white-grid` into `alpha/white-16`, `night/ink` into `night/900`. The old names stay as aliases for now.
- **Q03 · Light-mode panels** → `color/bg/surface` is pure white in Light, so panels separate from `color/bg/deep`.
- **Q04 · Node colours in Light** → keep them as they are for now. Nodes are decoration only; never use a node to carry meaning (for example as the only marker of a step or a status).
- **Q05 · Headline white** → keep the token `color/text/primary` (#F7FAFA); style-dna updated.
- **Q06 · Colour ratio 70/20/10** → per composition.
- **Q07 · Blue and violet text on dark** → allowed for large text only (24 px and up), never for body text.
- **Q08 · Grid margins** → 96 px on web, 128 px on slides, 64 px on social.
- **Q09 · Grid variants** → add a density option to the grid components (backlog). Tone and accent stay fixed.
- **Q10 · Button and control shape** → no pills. Sharp corners (`radius/none`) for buttons and every other UI control (switches, segmented pickers, inputs, selects, sliders, tags), like the cards and like temporal.io. The one exception: status chips (Missing, Draft, Defined, New, Pass, Fail) stay pills (`radius/full`). Decided 2026-11-27.
- **Q11 · Collage on light backgrounds** → allowed, with the light-friendly pieces.
- **Q12 · Orbit** → not a signature mark. It's one graphic element among many; use it when it helps the composition.
- **Q13 · Badge colours per ticket type** → confirmed as on page 08.
- **Q14 · Blog category looks** → confirmed as on page 08.
- **Q15 · Slides direction** → keep all three directions (A Deep space, B Collage, C Pop editorial light). Refinements come through Figma annotations.
- **Q16 · Slides page size** → 1920×1080.
- **Q18 · Spot inks** → yes: Pantone spot inks (neon for lime and mint) on backdrops and swag, CMYK for everything else.
- **Q21 · Logo rules** → clear space of half the mark height on every side; minimum size 96 px for the full logo and 24 px for the mark.
- **Q25 · Co-branding** (Replay and partners) → Temporal logo first, then a × in the middle, then the second logo.
- **Q30 · Grain over content boxes** → B: clean boxes. Grain sits under the content layer, so cards, panels and inputs stay clean, and Dark grain is at 70%. *Amended 2026-11-28 by a later annotation ("too much dirt noise texture"): the strength now lives in the component, Dark at 50% of the old values and Light noise 6%, instance at 100%. The clean-boxes decision is unchanged.* On dark assets the page background around a content panel stays clean black.
- **Q28 · Brand Hub privacy** → the public preview is fine for testing.
- **Brand Hub preview** → Vercel, team `info-matejtomancs-projects`, project `temporal-brand-hub`.
- **CMYK values** → added (`tokens/print.md`, draft until proofed).
- **Upscaling for print** → in the backlog.
- **Print tool** → InDesign as one option; an Illustrator connector if it is technically possible (backlog).
