# temporal-design-example

An example of how I build and run a design system with AI agents. It is a marketing and brand system ("Cosmic Pop") for Temporal, designed in Figma and maintained through Claude Code, the Figma MCP server and pull requests.

Not an official Temporal repository and not affiliated with or endorsed by Temporal Technologies. Shared as a work sample by Matej Toman (matejtoman.com).

## What to look at

| Where | What it shows |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Instructions every agent session reads first: sources of truth, order of docs, rules for parallel sessions |
| [`docs/style-dna.md`](docs/style-dna.md), [`docs/dos-and-donts.md`](docs/dos-and-donts.md) | Guidelines written to be read by people and by coding agents alike |
| [`tokens/`](tokens/) | Tokens exported from Figma variables (`tokens.json`, `tokens.css`), one source of truth for Figma and code |
| [`brand-hub/`](brand-hub/) | Next.js Brand Hub built on the tokens: color, type, grids, components, content blocks, accessibility. Live preview: https://temporal-brand-hub.vercel.app |
| [`skills/temporal-asset/`](skills/temporal-asset/) | A Claude skill that produces on-brand assets from the system without a designer in the loop |
| [`figma-plugins/`](figma-plugins/) | Small Figma plugins written for the workflow (contrast check, font swap) |
| [`docs/figma-changelog.md`](docs/figma-changelog.md), [`docs/open-questions.md`](docs/open-questions.md) | How agent edits in Figma are logged, and how open decisions are kept for people instead of being decided by an agent |
| Commit history | 98 commits from brief to rules, tokens and the Brand Hub, merged through pull requests |

## How it was built

- Figma is where the design is explored; tokens, rules and components are then synced to code and checked there.
- Claude Code sessions work in branches and open pull requests; a SessionStart hook keeps each session on the latest `main`.
- Accessibility (WCAG contrast) is checked in Figma with a plugin and again in the Brand Hub.

---

# temporal-design

Temporal marketing and brand design system ("Cosmic Pop").

- Figma: https://www.figma.com/design/GnCOLptVmEvva3lS6BU3rT/Temporal-Design-System
- Brand Hub preview: https://temporal-brand-hub.vercel.app (Vercel, redeploys on every merge to `main`)
- Start here: [`docs/style-dna.md`](docs/style-dna.md) (the look) and [`docs/dos-and-donts.md`](docs/dos-and-donts.md) (the rules)
- Markdown versions of temporal.io pages (for LLMs, agents and `.md` URLs): [`docs/markdown.md`](docs/markdown.md) (draft)

## Getting started (new team member)

You need:
- access to this GitHub repo
- edit access to the Figma file
- the [GitHub CLI](https://cli.github.com) (`gh`)
- [Claude Code](https://claude.com/claude-code): the desktop app or the CLI

1. **Sign in to GitHub** in the terminal. You only do this once per computer.
   ```bash
   gh auth login
   ```
2. **Clone the repo.**
   ```bash
   gh repo clone matejtoman/temporal-design
   ```
3. **Open the folder in Claude Code.** In the desktop app, choose the `temporal-design` folder as the project. In the CLI, run `cd temporal-design && claude`. When Claude Code asks whether to trust the folder, say yes. The project hooks and the `temporal-asset` skill only run in a trusted folder.
4. **Connect Figma.** Add the Figma connector in Claude Code. In the Figma desktop app, sign in with the account that has edit access to the file.
5. **Install the Figma plugins** for your own use. In the Figma desktop app, go to Plugins › Development › Import plugin from manifest and pick:
   - `figma-plugins/font-swap/manifest.json`
   - `figma-plugins/contrast-check/manifest.json`
6. **Optional: run the Brand Hub locally.**
   ```bash
   cd brand-hub && npm install && npm run dev
   ```

## Staying up to date

- **Claude sessions update themselves.** When a session opens in this folder, the SessionStart hook (`.claude/hooks/session-start.sh`) fetches GitHub. If you're on a clean `main`, it fast-forwards to the latest commit. Then it tells the session where it stands and points it to [`CLAUDE.md`](CLAUDE.md), which lists the docs every agent reads first.
- If the hook says it did **not** pull, you're on a branch or have uncommitted changes. Commit or stash them, then run:
  ```bash
  git checkout main && git pull
  ```
- **The rhythm:** do each piece of work on a branch, open a pull request, and merge it into `main`. Whatever is on `main` is what every new session and every teammate gets.
- **Figma is live.** Everyone edits the same file, so there's nothing to sync. Tokens are the exception. When variables or text styles change in Figma, ask Claude to re-export them to `tokens/figma-export.json` and run `node tokens/build.js`, so the repo and the Brand Hub stay in step.

## Contents

| Path | What |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Instructions every Claude session loads: what to read, Figma rules, repo rules |
| [`docs/`](docs) | Brief, style DNA, dos and don'ts, print spec, open questions, backlog, build brief, per-page handover notes |
| [`tokens/`](tokens) | Design tokens exported from Figma, plus generated `tokens.css`, `tokens.json` and CMYK print values (`print.md`, from `print-cmyk.py`) |
| [`figma-plugins/font-swap`](figma-plugins/font-swap) | Figma plugin that swaps Inter ↔ Aeonik, so work Claude builds in Inter can ship in Aeonik |
| [`figma-plugins/contrast-check`](figma-plugins/contrast-check) | Figma plugin that checks WCAG 2.2 text contrast (Dark/Light modes resolved). Claude runs the same check |
| [`brand-hub/`](brand-hub) | Brand Hub web app (Next.js static export): guidelines, logo and social tools, Brand Agent |
| [`skills/temporal-asset/`](skills/temporal-asset) | Claude skill that builds on-brand assets in Figma from the library |
