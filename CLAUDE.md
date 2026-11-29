# temporal-design: instructions for every Claude session

This repo holds the Temporal "Cosmic Pop" marketing and brand design system: Figma tooling, tokens, docs,
the Brand Hub web app and the `temporal-asset` skill. The design itself lives in Figma.

A SessionStart hook (`.claude/hooks/session-start.sh`) fetches GitHub when the session opens. It fast-forwards
`main` when the checkout is clean and prints the status. If it says the checkout was **not** pulled, tell the user
before you rely on the local files.

## Read before you work
1. [`docs/style-dna.md`](docs/style-dna.md): what makes an asset look like the brand Deck.
2. [`docs/dos-and-donts.md`](docs/dos-and-donts.md): brand protection (logo, font, Ziggy) and design rules.
   Then [`docs/taste.md`](docs/taste.md) and Figma page `12 · Gallery`: what good and bad look like, learned from the team's 👍/👎 ratings once the brand owner approves them. Rate assets in Figma with an annotation in the 👍 Good or 👎 Bad category; a rating is a signal, not a rule.
3. [`docs/build-brief.md`](docs/build-brief.md): Figma page IDs, tokens, text styles, the WCAG workflow and the rules for parallel sessions.
4. [`docs/open-questions.md`](docs/open-questions.md) and [`docs/backlog.md`](docs/backlog.md): open team decisions and agreed future work. Don't decide an open question yourself; follow its recommendation only when you mark the result as a draft.
5. For print work, [`docs/print.md`](docs/print.md) and the CMYK values in [`tokens/print.md`](tokens/print.md).
6. For the Markdown version of a web page (`.md` URLs, LLMs, agents), [`docs/markdown.md`](docs/markdown.md) (draft).
7. For an asset request, use the `temporal-asset` skill. It's in `.claude/skills/` and its source is in `skills/temporal-asset/`.

## Figma
- File: `GnCOLptVmEvva3lS6BU3rT`, https://www.figma.com/design/GnCOLptVmEvva3lS6BU3rT/Temporal-Design-System
- Load the `figma:figma-use` skill before any `use_figma` call.
- Page `01 · Brand direction` (the Deck) and `99 · Archive` are read-only references.
- Generated assets go on page `10 · Generated` only. Other pages belong to their owners (see build-brief).
- Never create, rename or edit variables, variable collections or text styles unless the user asks. Afterwards re-export them to `tokens/figma-export.json` and run `node tokens/build.js`.
- Text styles use Inter as a stand-in for Aeonik, because the Figma MCP can't load Aeonik. Before export, run the Font Swap plugin (`figma-plugins/font-swap`).
- Before you call a page done, run the contrast audit: paste `figma-plugins/contrast-check/core.js` into `use_figma` and end with `return await auditContrast(page, { level: 'AA' })`. Fix every fail.

## Rules
- **Figma requests:** annotations and unresolved comments in the Figma file are change requests. Work through them with [`docs/figma-review.md`](docs/figma-review.md). That means recording the old values, editing in place, closing the annotation and logging the change in `docs/figma-changelog.md` and on Figma page `11 · Changelog`. A cloud routine (`figma-review`) does this once a day at 11:00 CET.
- **English only** in everything that's saved: files, code, comments, commits, PRs, Figma layers and text. Chat with the user in their language.
- Work on a branch, never on `main` directly, and merge through a pull request.
- Before a PR: run `node tokens/build.js` if tokens changed, `node figma-plugins/*/test.js` if plugins changed, and `npm run lint:tokens && npm run build` in `brand-hub/` if the Brand Hub changed.
- Keep screenshots in `docs/handover/` as JPEG and under about 1 MB each.
- Don't invent brand facts (logo rules, Ziggy usage, claims). Mark them as drafts and list them under "Not decided yet" in `docs/dos-and-donts.md`.
- Use repo-relative paths in docs, never paths from your own machine.

## Map
| Path | What |
|---|---|
| `docs/` | Brief, style DNA, dos and don'ts, build brief, reviews, per-page handover notes |
| `tokens/` | `figma-export.json` (raw from Figma) to `build.js` to `tokens.css` and `tokens.json` |
| `figma-plugins/font-swap` | Inter ↔ Aeonik swap plugin (desktop Figma) |
| `figma-plugins/contrast-check` | WCAG contrast audit plugin, with `core.js` shared with Claude |
| `brand-hub/` | Next.js Brand Hub (static export): guidelines, tools, Brand Agent |
| `skills/temporal-asset/` | Asset-generation skill: catalog, recipes, `kit.figma.js`, lint |
