# Open questions

Decisions the team needs to make. Each question has a recommendation; answer with the ID (for example "Q03: B").
When a question is answered, the answer goes into the right doc or token, and the question moves to **Answered** at the bottom.

## Colour and tokens
- **Q01 · Signal colour.** `color/accent/signal` is lime on dark, but style-dna says lime is not for small decoration.
  - A: keep lime.
  - B: remap signal to mint on dark (recommended). Mint reads as "small highlight" already, and lime stays for CTAs.
- **Q02 · Duplicate colours.** `brand/orbit-pink` = `brand/supernova-pink`, `alpha/white-grid` ≈ `alpha/white-16`, and `night/ink` #171616 ≈ `night/900` #141414. Recommendation: merge each pair and keep the first name as an alias for a while.
- **Q03 · Light-mode panels.** In Light, `color/bg/deep` and `color/bg/surface` are the same colour (#F3F8F8), so panels don't separate. Recommendation: make surface white #FFFFFF in Light.
- **Q04 · Node colours in Light.** Teal on white is 2.1:1. That's fine as decoration, but nodes disappear as markers. Recommendation: keep them as they are, and never use nodes to carry meaning.
- **Q05 · Headline white.** Style-dna says #F5F5F5, while the token `color/text/primary` is #F7FAFA. Recommendation: keep the token and update the doc.
- **Q06 · Colour ratio 70/20/10.** Does it apply per composition or per campaign? Recommendation: per composition.
- **Q07 · Blue and violet text on dark** (contrast 2.6–4.0). Recommendation: allow them only for large text (24 px and up) and never for body text.

## Layout and components
- **Q08 · Grid margins.** 96 px on web, 128 px on slides and 64 px on social. Confirm, or give other values.
- **Q09 · Grid variants.** Should the grid components get tone, density and accent options, or stay fixed per component? Recommendation: add a density option only.
- **Q11 · Collage on light backgrounds.** Allowed, or a dark-only signature? Recommendation: allowed, with the light-friendly pieces only.
- **Q12 · Orbit.** Is it the signature brand mark, or one element among many? Recommendation: signature, with at most one per asset.
- **Q13 · Badge colours per ticket type** (attendee, speaker, sponsor, staff). Confirm the colours on page 08.
- **Q14 · Blog category looks.** Confirm the category-to-accent mapping on page 08.

- **Q30 · Grain over content boxes.** Style-dna says a `Texture/Grain` instance is the top layer of every asset, over the full frame. Figma notes on page 07 (2026-11-28) asked for clean boxes instead: no grain on cards, panels and inputs with text, a clean black page background around the CTA panel, and grain about 30% softer. The page 07 blocks were fixed one by one (see the 2026-11-28 rows in [figma-changelog.md](figma-changelog.md)), but the system rule hasn't changed yet.
  - A: keep the rule (grain on top of everything).
  - B: grain sits under the content layer, so cards, panels and inputs stay clean and only the background carries grain; Dark grain at 70% (recommended). Then update style-dna, dos-and-donts, the skill (`kit.figma.js`, lint) and the Brand Hub rules, and apply it to pages 08–10.

## Slides
- **Q15 · Slides direction.** Pick one of the three on page 09 (A Deep space, B Collage, C Pop editorial light), or keep two. Recommendation: A as the default, with C as the light variant.
- **Q16 · Slides page size.** 1920×1080 (as today) or Google's 10×5.625 in? Recommendation: keep 1920×1080. It's the same 16:9 ratio, and Google Slides scales it.

## Print
- **Q17 · Print profile.** US printers (GRACoL 2006) or European ones (FOGRA39)? It depends on where events are printed.
- **Q18 · Spot inks.** For signature pieces, should lime, mint, blue and violet print as Pantone spot inks, including neon for lime and mint? Recommendation: yes for backdrops and swag, CMYK for everything else.
- **Q19 · Printer.** Is there a regular printer we can ask for a proof and their ink limit?

## Missing input from Temporal
- **Q20 · Ziggy.** We need the official artwork, the approved poses and the usage rules.
- **Q21 · Logo rules.** Are clear space (half the mark height) and minimum size (96 px for the full logo, 24 px for the mark) OK, or does the brand team have its own?
- **Q22 · Tone of voice.** Does a doc exist, or should we draft one?
- **Q23 · Motion.** Do we need motion rules now (social video, web), or later?
- **Q24 · Photo licensing.** Which stock sources may we use, and where do licences live?
- **Q25 · Replay co-branding.** What are the rules when Temporal and Replay appear together?
- **Q26 · Aeonik.** Is a web licence planned (Brand Hub, web), and who swaps the Figma text styles?
- **Q27 · Old slide template.** The link was missing in the brief. Can we get it?

## Tools and hosting
- **Q28 · Brand Hub privacy.** The preview at https://temporal-brand-hub.vercel.app is public. Is that OK for testing, or should we pay for password protection?
- **Q29 · Illustrator connector.** Build it now, or after the first print job goes through InDesign?

## Answered
- **Q10 · Button and control shape** → no pills. Sharp corners (`radius/none`) for buttons and every other UI control (switches, segmented pickers, inputs, selects, sliders, tags), like the cards and like temporal.io. The one exception: status chips (Missing, Draft, Defined, New, Pass, Fail) stay pills (`radius/full`). Decided 2026-11-27.
- **Brand Hub preview** → Vercel, team `info-matejtomancs-projects`, project `temporal-brand-hub`.
- **CMYK values** → added (`tokens/print.md`, draft until proofed).
- **Upscaling for print** → in the backlog.
- **Print tool** → InDesign as one option; an Illustrator connector if it is technically possible (backlog).
