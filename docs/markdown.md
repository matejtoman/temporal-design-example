# Cosmic Pop in Markdown: the identity in plain text

**Status: draft (2026-11-28).** Every temporal.io page is also served as Markdown, for LLMs, agents and people who prefer text. This file sets how the identity carries over when the page is text, and how the site shows that text to humans. The team still has to confirm it (see "Not decided yet" at the end).

- Reference: the Markdown mock on Figma page `00 · References` (frame `102:5538`, a Customer Stories page). This file is built on it.
- Figma doc frame: page `04 · Foundations`, `Foundations / 09 Markdown` (`111:1899`).
- Brand Hub: `/markdown/`.

## Two renderings of one page: HUMAN and MACHINE
Every URL has two renderings, and the visitor can switch between them:

| | HUMAN | MACHINE |
|---|---|---|
| What it is | The normal web page: starfield, grain, glows, grid, Light headlines, lime buttons. | The page's Markdown source, shown as text in a mono, dark, quiet layout, with an ASCII-art illustration beside it. |
| Who it's for | People browsing. | Agents, LLMs, developers who want the text, anyone who copies the page into a tool. |
| How to get it | Open the URL. | The HUMAN / MACHINE toggle on the page, `Accept: text/markdown`, or `.md` appended to the URL. |

The raw `.md` that an agent receives is exactly the text in the MACHINE view's left column. The MACHINE view adds only chrome around it (the header, the ASCII illustration, the toggle), and that chrome is never part of the `.md` file.

## The MACHINE view: identity elements
In the MACHINE view the Cosmic Pop atmosphere is rebuilt out of text. These five elements make it recognisably Temporal.

### 1. Mono everything
- The whole view is set in the brand mono, **Space Mono** (the reference mock uses JetBrains Mono as a stand-in). One size for the Markdown body (about 13–14 px on web), no headline sizes. A heading is a `#` line, not big type.
- Text is shown **as source**, not rendered: `#`, `**`, `[`, `](…)`, `|` and `-` stay visible.

### 2. Colour as syntax, not decoration
Background is `color/bg/canvas` (`#141414`), with **no grain, no glow and no starfield**. The only colour is syntax colouring:

| Role | Token | Example |
|---|---|---|
| Text (headings, paragraphs, table cells) | `color/text/primary` | `Customer Stories` |
| Markup and URLs (`#`, `-`, `[ ]`, `(https://…)`, `\|`, `<!-- -->`) | `color/text/secondary` | `](https://temporal.io/product)` |
| Link text | `color/accent/signal` (mint on dark) | `Overview` |
| Dividers (the line between the columns) | `color/border/default` | |

The reference mock colours link text blue. Blue `#444CE7` fails contrast as small text on dark (2.3–2.9:1), so link text uses `color/accent/signal` instead. No other accents in the text column.

### 3. The header
- Top left: the word **Temporal** in the mono, `color/text/primary`. This is the logo in the MACHINE view. Don't put the logo image or an ASCII drawing of the mark here.
- Top right: a **copy** icon button that copies the full Markdown to the clipboard. Nothing else in the header.

### 4. The ASCII illustration
The right column holds one large ASCII-art illustration: the plain-text version of the hero object and the starfield.
- **Subject:** one object from the space world, the same one as the HUMAN hero where possible (planet, moon, asteroid, comet). Never a logo, a mascot, a portrait, text or a diagram.
- **Ramp:** built from a small character set, darkest to brightest: space, `.`, `:`, `-`, `=`, `!`, `|`, `#`. No letters, no digits, no emoji, no box-drawing or block characters.
- **Starfield and nodes:** sparse `.` and `+` characters around the object. A few `+` marks take the node colours (`color/node/yellow`, `teal`, `pink`, `orange`); everything else is grey (`color/text/secondary` at reduced opacity). This is the plain-text equal of the grid nodes and crosshairs: small, scattered, never more than about ten coloured characters.
- **Placement:** top right, large, partly off the right edge, like the corner glows. It never sits behind the Markdown text.
- **Source:** convert an approved library image (`Atmosphere/*`, page 05) with an image-to-ASCII step and export it as an image or a pre-rendered text layer. Don't hand-draw a new object. (draft: the conversion tool and settings are not chosen yet.) The planet in the reference mock is the first approved example.
- **Accessibility:** decorative. On the web it gets `aria-hidden="true"` (or empty alt) and is skipped by screen readers.
- **Not in the `.md` file.** Agents get the text column only. ASCII art in a file an agent reads is noise and costs tokens.
- **Motion (optional):** a slow drift of the `+` stars, 8 s+ per loop, off for `prefers-reduced-motion`.

### 5. The HUMAN / MACHINE toggle
- Fixed at the **bottom left** of every page, in both renderings, on a `color/bg/surface` bar.
- Two segments, `HUMAN` and `MACHINE`, in small uppercase Space Mono (Eyebrow/S), each with a small round status dot before the label. The active segment has a hairline border (`color/border/strong`) and `color/text/primary`; the inactive one has no border and `color/text/secondary`.
- Sharp corners (`radius/none`) like every control. The dot is round (status dots are the allowed exception).
- After the toggle, a keyboard hint in the same style: `/ | ⌘K`.
- Switching keeps the URL and the scroll position. The choice is remembered for the next page.
- It's a real control: keyboard reachable, visible focus ring, `aria-pressed` on the active segment.

## The Markdown itself
These rules apply to the text an agent receives, and so to the MACHINE view's left column.

### Page structure (top to bottom)
1. **Nav** as a nested Markdown list of links, wrapped in `<!-- nav -->` and `<!-- /nav -->` comments so agents can skip it. Groups without a page of their own (Platform, Use Cases, Resources) are plain list items; everything with a URL is a link. The utility links go on the last line, separated by ` · `: `[Talk to Sales](…) · [GitHub](…) · [Log In](…) · [Try Free](…)`.
2. **Frontmatter** (see below).
3. **One H1**, then the lead paragraph, then an optional announcement as a blockquote.
4. **Sections** as H2, items as H3.
5. **Filters** (on index pages) as a list of task-list checkboxes.
6. **For agents**: one fixed sentence, on every page (see below).
7. **Footer**: one line of links separated by ` | `, then the copyright line.

### Frontmatter
```yaml
---
title: Customer Stories | Temporal
description: How engineering teams run durable execution on Temporal.
url: https://temporal.io/customers
---
```
- **Required:** `title` (the web page title, with ` | Temporal`), `description` (one sentence, 50–160 characters, no CTA) and `url` (the canonical **web** URL, never the `.md` URL).
- **Optional** (draft): `type` (`blog`, `product`, `docs`, `webinar`, `event`, `case-study`, `index`, `page`), `products` (`temporal-cloud`, `temporal-oss`, `temporal-sdk`), `updated` (ISO date). Event pages add `event_start` and `event_end` with a time-zone offset.
- No share images, campaign ids or UTM fields.

### Headings
- One H1 per page: the page name without ` | Temporal` (`# Customer Stories`).
- H2 for sections, H3 for items, no skipped levels, nothing below H4. ATX style (`#`) only.
- Title case for page names and product names, as in the site navigation; sentence case for everything else. No ALL CAPS, no exclamation marks, no emoji.
- The web eyebrow and the highlighted word don't exist here. The headline reads as plain text.

### The name
- **Temporal**: capital T, one word. `temporal` only in URLs, code and package names. Never `TEMPORAL` or `Temporal.io` as a name.
- Products and concepts keep their capitals: Temporal Cloud, Workflow, Activity, Worker. (draft until the voice rules exist)
- The copyright line is the text signature: `© Temporal Technologies Inc. All rights reserved.`
- Co-branding in text: `Temporal × Partner`, Temporal first.

### CTAs and links
On the web a CTA is a lime button. In Markdown it is a link whose text says what happens next.
- Primary and secondary CTAs sit on one line, separated by ` · ` (two spaces either side, as in the reference): `[Start building for free](…)  ·  [Talk to Sales](…)`.
- A "go to the item" link may end with ` →`: `[Read the story →](…)`, `[View case study →](…)`. That's the only arrow, and only at the end of link text.
- Never `[Click here]`, `[Learn more]`, bold or capitalised links, or buttons drawn with brackets.
- Use absolute `https://` URLs in published files. `#` is only for mocks.

### Tags
Product, language and category tags are inline code, one per tag, before the links: `` `AI` `TypeScript` ``. They replace the lime and blue tag chips.

### Tables
- GitHub-flavoured tables with the columns **padded with spaces so the pipes line up**. The table has to read as a table in plain text too, without rendering.
- A header row, a separator row of `-`, at most six columns. Numbers and units as on the web page.
- An index page (stories, posts, events) ends its list with an index table: one row per item, short columns.
- No ✓ ✗ or coloured dots: write `Yes`, `No`, `Partly`.

### Filters
Filters on index pages become task-list checkboxes with counts, one line per filter group:
```md
- Use Case: [ ] AI (26), [x] Financial Services (24), [x] High Tech (2)
- Deployment: [ ] Self-hosted (46), [x] Cloud (92)
```
`[x]` means the filter is applied to the list on this page. Add a "Filtered by:" line above the list so the state is clear in prose too.

### Code blocks
- Fenced, with a lower-case language tag: `go`, `java`, `typescript`, `python`, `csharp`, `php`, `ruby`, `bash`, `console`, `json`, `yaml`, `text`.
- Shell commands without a `$` prompt, so they can be copied.
- Code that is shown runs as shown, or marks what is left out (`// ...`).
- The web code window's chrome (dots, file tab) is dropped. Put the file name above the block as inline code.

### Callouts and quotes
- Announcements are a one-line blockquote with a link: `> We're heading to Vegas for AWS re:Invent. Booth #1382. [Book a meeting](…)`.
- Docs-style notes use GitHub alerts: `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`. At most one per section.
- Customer quotes are blockquotes with the attribution on its own line.

### Images, alt text and captions
- Keep only images with content (diagrams, product screenshots, charts, speaker photos) as `![alt](https://…)`.
- Alt text says what the image means, under about 125 characters (accessibility rules, page 04 `16:15959`).
- A diagram or chart also gets its content in text right under it, as a list or a table.
- A caption is an italic line under the image.
- Decorative images (starfield, glows, collage scraps) are left out with no placeholder.

### For agents
Every page ends its body with this section, word for word:
```md
## For agents

This page is also served as markdown. Request it with `Accept: text/markdown` or append `.md` to the URL.
```

### Footer
```md
[Docs](https://docs.temporal.io) | [Pricing](https://temporal.io/pricing) | [Blog](https://temporal.io/blog) | [Partners](…) | [About](…) | [Careers](…)
© Temporal Technologies Inc. All rights reserved.
```

## Tone without visuals
- **Say the thing first.** The lead after the H1 says what the page is and what's on it ("45 customer stories. Filter by use case, deployment and audience."). An agent may read only that.
- **Concrete over clever.** Real names, real numbers from approved copy, no hype words.
- **No visual references.** Never "see the image on the right", "click the green button" or "scroll down".
- **Short.** Paragraphs of three or four sentences at most; one paragraph is one line.
- **No exclamation marks, no ALL CAPS, no emoji, no hashtags or @handles.**
- **Ask, don't guess.** Placeholders in mocks are marked in brackets (`[GROWTH STAT DESCRIPTION]`) and never ship.

## What to drop
| Drop from the `.md` | Instead |
|---|---|
| Starfield, glows, asteroid and other hero images | The ASCII illustration, in the MACHINE view only |
| `Texture/Grain`, grid lines, orbit, pixel blocks | Nothing. The MACHINE view is clean black |
| Highlighted word (mint or lime box) | The sentence on its own |
| Eyebrow labels, tag chips | `type` in frontmatter, inline-code tags |
| Lime buttons | Link text, ` · ` separators |
| Logo image, logo walls | The word Temporal; customer names in text |
| Emoji, ★ ✦ ✓ ✗ ●, box-drawing characters | Words. Allowed symbols: `·`, `\|`, `→` at the end of a link, `×`, `©` |
| Carousels, tabs, accordions | Every panel's content in order, under its own heading |
| Embeds, iframes, HTML wrappers, tracking | Plain Markdown; a video is a link with its title and length |

## Example: a blog post as Markdown
Sample copy, not approved for publishing. The nav block is cut short here.

````md
<!-- nav -->
- [Docs](https://docs.temporal.io)
- [Pricing](https://temporal.io/pricing)
- [GitHub](https://github.com/temporalio) · [Try Free](https://temporal.io/get-cloud)
<!-- /nav -->

---
title: Durable execution, explained | Temporal
description: What durable execution is and how Temporal runs your code to completion.
url: https://temporal.io/blog/durable-execution-explained
---

# Durable execution, explained

Durable execution means your code runs to completion, even when servers crash, networks fail or a step takes days.

`Blog` `TypeScript`

## A first Workflow

`workflows.ts`

```typescript
import { proxyActivities } from '@temporalio/workflow';
import type * as activities from './activities';

const { sendEmail } = proxyActivities<typeof activities>({
  startToCloseTimeout: '1 minute',
});

export async function welcome(email: string): Promise<void> {
  await sendEmail(email);
}
```

> [!NOTE]
> Workflow code must be deterministic. Put network calls, like sending an email, in Activities.

[Start building for free](https://temporal.io/get-cloud)  ·  [Read the docs →](https://docs.temporal.io)

## For agents

This page is also served as markdown. Request it with `Accept: text/markdown` or append `.md` to the URL.

[Docs](https://docs.temporal.io) | [Pricing](https://temporal.io/pricing) | [Blog](https://temporal.io/blog)
© Temporal Technologies Inc. All rights reserved.
````

## Checklist
- [ ] Nav in `<!-- nav -->` comments; frontmatter with `title`, `description`, `url`.
- [ ] One H1; no skipped heading levels.
- [ ] CTAs as link text on one line with ` · `; absolute URLs.
- [ ] Tables padded so they read unrendered; filters as `[x]` / `[ ]` with counts.
- [ ] Every code fence tagged; no `$` prompts.
- [ ] No emoji, decorative Unicode or visual references; no ASCII art in the `.md`.
- [ ] "For agents" section, footer link row and copyright line.
- [ ] MACHINE view: mono, clean black, link text in `color/accent/signal`, ASCII illustration top right, HUMAN / MACHINE toggle bottom left.

## Not decided yet
- The whole file is a draft until the web and content teams confirm it.
- Link colour in the MACHINE view: the reference mock uses blue, which fails contrast; this draft uses `color/accent/signal`.
- Mono font: the reference uses JetBrains Mono; this draft uses the brand mono, Space Mono.
- The ASCII conversion tool, character ramp and which library images become ASCII illustrations.
- Optional frontmatter fields and the product tag slugs.
- Capitalisation of Temporal concepts (Workflow, Activity, Worker) in marketing copy, pending the voice rules.
- How the `.md` endpoints and content negotiation are served is an engineering decision.
