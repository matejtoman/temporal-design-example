# Temporal Font Swap (Figma plugin)

Swaps one font family for another in Figma, matching weights: Inter Light → Aeonik Light,
Inter Medium → Aeonik Medium, and back. Other fonts (Space Mono, icons) are left alone.

## Why it exists

Our brand font is Aeonik, but Claude builds in Figma through the Figma MCP, which only sees fonts
hosted by Figma (Google Fonts, or fonts shared on an Organization plan). It can't see Aeonik.
So Claude builds everything with the Inter text styles, and this plugin switches the result to
Aeonik. It runs in your Figma desktop app, which *can* use the Aeonik installed on your computer.

## Install (once per person)

1. Install Aeonik on your computer (needs a license seat) and restart Figma.
2. Open the Figma **desktop app** (plugins can't be imported in the browser).
3. In any file: **Plugins → Development → Import plugin from manifest…**
4. Pick `figma-plugins/font-swap/manifest.json` from this repo.

It now appears under **Plugins → Development → Temporal Font Swap**.

## Use

| You want to… | Do this |
|---|---|
| Ship one banner/post/slide that Claude built | Select the frame → run the plugin → **Inter → Aeonik**, scope **Selection** |
| Review the whole system in Aeonik | Scope **Text styles**, Inter → Aeonik. All linked text updates. |
| Let Claude keep building after a review | Scope **Text styles**, **Aeonik → Inter**. Claude can't use styles set to Aeonik. |
| Clean up a page with hard-coded Inter | Scope **Current page** or **Whole file** |

### Things to know

- **Selection / page / file** set the font directly on text layers. Text that uses a text style can lose its
  style link; the plugin reports how many layers did. That's fine for finished assets.
- **Text styles** changes the shared styles in the file. While they're on Aeonik, Claude can't create text with
  them, so switch them back to Inter before asking Claude for new work.
- Text whose current font is missing on your computer is skipped and listed in the result.
- When weights don't line up exactly, the closest one wins (Inter Semi Bold → Aeonik Medium).

## Develop

Plain JavaScript, no build step. `code.js` runs in Figma; `ui.html` is the panel.

```bash
node figma-plugins/font-swap/test.js
```

tests the weight-matching logic.
