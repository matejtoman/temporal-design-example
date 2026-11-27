# Temporal Contrast Check (Figma plugin)

Checks WCAG 2.2 text contrast for every text layer in the selection or on the current page.

- Resolves color **variables in each layer's own Dark/Light mode**, so a frame switched to Light is checked in Light.
- Finds what is actually behind the text: overlapping lower layers and parent frames, blending
  semi-transparent layers (e.g. `color/overlay/scrim`).
- Normal text needs **4.5:1**, large text (24px+, or 18.66px+ bold) **3:1**. AAA: 7:1 / 4.5:1.
- Text on photos or gradients can't be measured reliably; it's listed as **check by eye**.
- Click a result to select and zoom to the layer.

## Install

Figma **desktop app** → **Plugins → Development → Import plugin from manifest…** →
`figma-plugins/contrast-check/manifest.json`.

## Claude uses the same check

Claude can't run plugins, so it pastes `core.js` into a `use_figma` call and ends it with:

```js
const page = await figma.getNodeByIdAsync('<page id>');
await figma.setCurrentPageAsync(page);
return await auditContrast(page, { level: 'AA', limit: 50 });
```

Same logic, same results as the plugin.

## Limits

- Non-text contrast (icons, chart bars, borders: 3:1) isn't measured yet; check those by eye.
- Effects (shadows, blurs, blend modes) and masks are ignored.
- Mixed-color text is reported by its worst segment.

## Develop

`core.js` (audit logic) + `plugin.js` (Figma shell) → `code.js` via the build step. Edit the sources, then:

```bash
node figma-plugins/contrast-check/build.js
```

```bash
node figma-plugins/contrast-check/test.js
```
