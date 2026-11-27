# Tokens

Exported from the Figma variables and text styles (file `GnCOLptVmEvva3lS6BU3rT`).

| File | What |
|---|---|
| `figma-export.json` | Raw export: collections, modes (Dark/Light), aliases, CSS names, text styles |
| `tokens.css` | CSS custom properties. Dark is default; `[data-theme="light"]` switches. `.ts-*` classes for text styles |
| `tokens.json` | Resolved values for code and agents: `color.dark`, `color.light`, `size`, `textStyles` |

Regenerate after re-exporting from Figma:

```bash
node tokens/build.js
```

Fonts: text styles use Inter + Space Mono (Aeonik isn't available to Claude's Figma access). Set `--font-sans` to
Aeonik where it is licensed for web.
