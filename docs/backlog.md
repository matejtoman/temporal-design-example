# Backlog

Work that's agreed but not started. Newest decisions first. When you pick an item up, move it into a PR and delete it here when it merges.

## Figma library
- **Grid density option** (Q09): add a density variant (for example Sparse / Default / Dense) to the grid components on page 02. Tone and accent stay fixed.

## Print pipeline
- **Upscale small images before print.** If a raster image (photo, starfield, asteroid, holographic, glow, grain) is too small for its print size (see the resolution rules in [print.md](print.md)), upscale it first with Magnific or Adobe (Photoshop Super Resolution, or Firefly upscale), then check it at 100% for artifacts before it goes into the print file. Ask the brand team for the original high-res sources first, because upscaling is the fallback.
- **Print output through InDesign or Illustrator, user's choice.** The InDesign MCP works today. Add a flow that turns a Figma frame into a print PDF: place the Figma export, swap in the CMYK and spot swatches, add bleed and marks, and export PDF/X-4.
- **Illustrator connector.** The team usually finishes print in Illustrator. No Illustrator MCP exists in the connector registry, but it's technically possible to build one:
  - **Option A:** a small local MCP server that runs Illustrator scripts through AppleScript (`do javascript`) on macOS. It's proven, but it's macOS-only, ExtendScript only and a bit fragile.
  - **Option B:** a UXP plugin bridge like the InDesign MCP (`~/.claude/mcp-servers/indesign-uxp-server`), if the installed Illustrator version supports UXP plugins. It's faster and more reliable.
  - Start by checking whether Illustrator 2027 loads UXP plugins, then pick an option.
- **Pantone and spot inks** for lime, mint, blue and violet, chosen with the printer (see [open-questions.md](open-questions.md)).

## Figma review
- **Trigger the review from Figma.** Figma can send a webhook when someone comments (`FILE_COMMENT`) or when a version is saved (`FILE_VERSION_UPDATE`); there is no webhook for annotations. A webhook could start the existing cloud routine `figma-review` (it already reaches Figma through the connector). Until then, use "Run now" or ask Claude.
- **Summer time:** the routine's cron is in UTC (`0 7,9,11,13,15,17,19 * * *`). Shift every hour back by one (`0 6,8,10,12,14,16,18 * * *`) when Europe switches to summer time (late March), to keep 08:00–20:00.
- **More run times for the US team.** Today the runs are every two hours from 08:00 to 20:00 CET. Add a US afternoon run when the US team starts using it.

## Brand Hub
- **Lock the Brand Hub preview** if it needs to stay private. It runs at https://temporal-brand-hub.vercel.app and is public on the Hobby plan; Vercel's password protection needs a paid plan.
- **Brand Agent in Slack**, after the team has tested it on the web preview.

## Slides
- **Build the real Google Slides template** once the team has picked a direction on Figma page 09. Flatten the backgrounds into PNGs and keep text as placeholders (see `docs/handover/09-slides-templates.md`).

## Fonts
- **Aeonik:** web licence for the Brand Hub, and the final Font Swap (Inter → Aeonik) in the Figma text styles.
