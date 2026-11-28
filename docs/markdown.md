# Cosmic Pop in Markdown: the identity in plain text

**Status: draft (2026-11-28).** Every temporal.io page will also be served as Markdown: at a `.md` URL, to LLMs and agents, and in feeds and readers. This file sets how the identity carries over when there is no colour, no image, no font and no layout. The team still has to confirm it (see "Not decided yet" at the end).

Figma: page `04 · Foundations`, frame `Foundations / 09 Markdown` (`111:1899`, a web page next to its Markdown). Brand Hub: `/markdown/`.

## The idea
On the web, Cosmic Pop is atmosphere: starfield, grain, glows, grid, orbit, pixel blocks. In Markdown all of that is gone. What is left is the part that was always the brand underneath: **structure, words and code**. So the Markdown version has to be:

- **Complete.** Everything a reader needs is in the text. Nothing important lives only in an image, a colour or a hover state.
- **Calm.** One H1, a short lead, clean sections. The plain-text equal of "leave a third of the canvas empty".
- **Exact.** Correct names, real code that runs, links with real destinations. An agent will act on what it reads.
- **Plain.** No decoration made of characters: no ASCII art, no emoji, no ★ or → bullets, no fake boxes.

A Markdown page is not a lesser copy of the web page. For an agent it is the main version, so write it to be read on its own.

## 1. Headings
| Rule | Example |
|---|---|
| Exactly **one H1** per page, the same text as the page title (not the SEO title with " \| Temporal"). | `# Durable execution, explained` |
| H2 for sections, H3 for sub-sections. **Never skip a level** and don't go below H4. | `## How it works` → `### Retries` |
| **Sentence case** for every heading, like the web headlines. Only names keep their capitals. | `## Run your first Workflow` not `## Run Your First Workflow` |
| No ALL CAPS, no exclamation marks, no emoji, no trailing colon or full stop. | |
| The web eyebrow (small mono label, for example `WEBINAR`, `CASE STUDY`) is **not** a heading and not visible text. It goes into frontmatter as `type`. | `type: webinar` |
| The one highlighted word (mint text or lime box) has **no** Markdown equivalent. Don't bold or italicise it. The headline just reads as a sentence. | `# Build apps that never lose state` |
| Headings say what the section is about. No teaser headings like "But wait…". | |

Use ATX headings (`#`), never the underline style (`===`, `---`).

## 2. The brand name and the logo as text
- The wordmark in text is the word **Temporal**: capital T, one word, never `TEMPORAL`, never `Temporal.io` as the name, and `temporal` in lower case only in code, package names and URLs.
- **Don't draw the logo** in characters (no ASCII mark, no Unicode symbols standing in for it) and don't put the logo image at the top of the Markdown. The name in the H1, the frontmatter and the signature is enough.
- **Products and terms** keep their capitals: Temporal Cloud, Workflow, Activity, Worker, Task Queue, Namespace when they mean the Temporal concept. Lower case when they mean the general word. (draft: follow the docs style guide once the voice rules exist.)
- **Text signature** (draft): every page ends with a horizontal rule and one line that names the source and the canonical URL. It replaces the logo and the footer.

```md
---

Temporal · <https://temporal.io/blog/durable-execution-explained>
```

  The middle dot ` · ` is the only separator. No tagline, no "Powered by", no copyright block, no social icons.
- **Co-branding** in text: `Temporal × Partner` with the multiplication sign `×` (U+00D7), Temporal first, as in the visual rule.

## 3. CTAs and links
On the web a CTA is a lime button. In Markdown it is a **sentence with a link**.

| Rule | Do | Don't |
|---|---|---|
| The link text says what happens next, like the button label. | `[Start free on Temporal Cloud](https://temporal.io/get-cloud)` | `[Click here](…)`, `[Learn more](…)` |
| **One primary CTA** per page, as its own short paragraph at the end of the body, before the signature. A secondary text link may sit next to it. | `[Start free](…) or [read the docs](…).` | A row of five links, buttons drawn with brackets `[ Start free ]` |
| No bold, caps or arrows to make a link look like a button. | `[Register for the webinar](…)` | `**[REGISTER NOW →](…)**` |
| Use **absolute URLs** (`https://temporal.io/...`) so the link works wherever the text is pasted or fetched. | | `/docs/...` |
| Link to the `.md` version only when the target is a Markdown endpoint the reader asked for; otherwise link to the canonical web URL. | | |
| Inline links in body text. Use reference-style links only for long lists of sources at the end. | | Bare pasted URLs in sentences |
| Spell out the destination when the link text alone could mislead (downloads, external sites). | `[Download the one-pager (PDF, 1 MB)](…)` | |

Event pages always write the date and time with a time zone in text: `10:00 PT / 18:00 GMT, 4 March 2027`.

## 4. Code blocks
Code is the part of the brand that survives best in plain text. Treat it as the hero.

- Always **fenced** with three backticks and a **language tag**. Never indented code blocks, never a block without a tag.
- Language tags, lower case: `go`, `java`, `typescript`, `python`, `csharp`, `php`, `ruby`, `bash` (shell commands), `console` (commands with output), `json`, `yaml`, `toml`, `text` (plain output, logs). Use `typescript`, not `ts`; `bash`, not `sh` or `shell`.
- Shell commands have **no `$` prompt**, so they can be copied as they are. When output matters, use a `console` block with `$` on the command line, or put output in a separate `text` block.
- Code that is shown has to **run** as shown, or say clearly what is left out (`// ...`). No fake API calls in marketing pages.
- Multi-language samples: one block per language, each under an H3 or a bold label line (`**Go**`), in the order Go, Java, TypeScript, Python, .NET, PHP, Ruby. (draft: matches the docs SDK order)
- Inline code for identifiers, commands, file names and values: `` `temporal server start-dev` ``.
- The web code window (dark panel, traffic-light dots, file tab) is decoration. Drop it. If the file name matters, put it on the line above as inline code: `` `workflows.ts` ``.

## 5. Tables
- Use GitHub-flavoured Markdown tables with a header row. Keep them to **six columns at most** and short cells; a table that needs wrapping prose is a list.
- Left-align text, right-align numbers (`---:`). Units in the header (`Latency (ms)`), not in every cell.
- No empty cells: write `None` or `n/a`.
- A web comparison table with ticks and crosses becomes words: `Yes` / `No` / `Partly`, never ✓ ✗ or coloured dots. Colour never carries the meaning (the same rule as on the web, see accessibility).
- Every table gets one sentence above it that says what it shows.
- Pricing and plan tables: copy the numbers from the live page only. Never round or restate them.

## 6. Callouts and admonitions
On the web these are panels with an icon and a tinted fill. In Markdown use the GitHub alert syntax, which most renderers and LLMs understand, and which falls back to a plain blockquote:

```md
> [!NOTE]
> Workflows must be deterministic. Put network calls in Activities.
```

- Allowed types: `NOTE` (extra context), `TIP` (a better way), `IMPORTANT` (needed to succeed), `WARNING` (can break something), `CAUTION` (data loss or security). Choose the mildest one that fits.
- At most **one callout per section**, two or three per page. A callout is the plain-text "one focal point".
- No emoji or symbols as icons (no ⚠️, 💡, ℹ️). The type label is the icon.
- Quotes from customers and speakers are plain blockquotes with the attribution on its own line, not a callout:

```md
> Quote text, approved and unchanged.
>
> Name, Role, Company
```

## 7. Images, alt text and captions
- Keep only images that carry **content**: diagrams, product screenshots, charts, speaker photos, the event key visual. Drop the rest (see section 10).
- Write the image as `![alt text](https://temporal.io/... "optional title")` with an absolute URL.
- **Alt text says what the image means**, under about 125 characters, following the accessibility rules on page 04 (`16:15959`): people (who, doing what), key art (the idea), charts (the number and the takeaway), logos (the name only).
- **Diagrams and charts also get the content in text.** Directly under the image, give the steps as a numbered list or the data as a table. An agent can't read the picture.
- **Captions** go in an italic line right under the image, one sentence, ending with the source or credit if there is one: `*Figure 2. A Workflow retries a failed Activity. Source: Temporal docs.*`
- Text baked into an image (a headline in the key visual, a stat card) is repeated in the body text, word for word.
- Decorative images get no Markdown at all. Don't write `![](…)` with empty alt; leave the image out.

## 8. Frontmatter
Every Markdown page starts with YAML frontmatter. Agents use it for routing and citations, so keep the fields exact.

```yaml
---
title: "Durable execution, explained"        # same as the H1, no " | Temporal"
description: "What durable execution is, why it matters and how Temporal runs it."  # one sentence, 50–160 characters, no CTA
canonical: "https://temporal.io/blog/durable-execution-explained"   # absolute web URL, never the .md URL
type: blog                                   # blog | product | docs | webinar | event | case-study | page
products: [temporal-cloud, temporal-oss]     # product tags, from the list below
topics: [durable-execution, workflows]       # optional, lower-case-kebab
sdks: [typescript]                           # optional, only when the page has code
published: 2026-11-28                        # ISO 8601 date
updated: 2026-11-28                          # ISO 8601 date, when the content changed
authors: ["First Last"]                      # blog and docs only
lang: en
---
```

- **Required:** `title`, `description`, `canonical`, `type`, `products`, `updated`. The rest is optional.
- **Product tags (draft list):** `temporal-cloud`, `temporal-oss` (the open-source server and CLI), `temporal-sdk` (SDK-level content, use with `sdks`), `none` (company pages). The team still has to confirm the list and the slugs.
- `sdks` values match the code fence tags: `go`, `java`, `typescript`, `python`, `csharp`, `php`, `ruby`.
- No marketing fields in frontmatter (no `og:image`, no campaign ids, no UTM). The `.md` version has no share image.
- Event pages add `event_start` and `event_end` as ISO 8601 date-times **with offset** (`2027-03-04T10:00:00-08:00`) and `location` (`online` or a city).

## 9. Tone without visuals
Without the starfield and the big Light headline, the words carry the whole brand. Until the voice rules exist (rule 34, Missing), these apply:

- **Say the thing first.** The first paragraph after the H1 is the lead: one or two sentences that answer what this page is and who it's for. An agent may read only that.
- **Concrete over clever.** "Temporal retries failed Activities until they succeed" beats "Never worry about failure again".
- **No hype words and no superlatives** without a source: no "revolutionary", "magic", "blazing fast", "best-in-class".
- **Write for someone who will act.** Steps are numbered lists, prerequisites come first, every command can be copied.
- **No visual references.** Don't write "see the diagram on the right", "click the green button", "scroll down" or "as shown above". Name the thing.
- **Short paragraphs:** three or four sentences at most. Body lines stay readable without a column width, so don't hard-wrap prose; one paragraph is one line.
- **Numbers, names and claims** follow the same rule as everywhere: approved copy and real data only. Write numbers as digits with units (`99.99%`, `10 ms`).
- **No exclamation marks**, no ALL CAPS, no hashtags or @handles in the body.

## 10. What to drop
These exist only for the eye. Leave them out of the Markdown completely, with no placeholder:

| Drop | Why |
|---|---|
| Starfield, glows, atmosphere images, the asteroid and other hero objects | Decoration. They carry no content. |
| `Texture/Grain` and any texture | Decoration. |
| Grid lines, nodes, orbit arcs, crosshair marks, pixel blocks, perspective floors | Decoration. |
| The highlight (mint word, lime box) | Emphasis made of colour. The sentence carries it. |
| Eyebrow labels (`WEBINAR`) as visible text | Moves to `type` in frontmatter. |
| Navigation, header, mega menu, footer, cookie banner, newsletter box, social icons | Site chrome. The signature line replaces the footer. |
| Logo image, partner logo walls | The name in text is enough. A list of customers is a sentence or a list of names, only with approval. |
| **Emoji** of any kind, in headings, lists, callouts or links | Off-brand on the web too, and noise for agents. |
| Decorative Unicode: ★ ✦ ➜ → ✓ ✗ ●, box-drawing characters, ASCII art, `---` used as decoration | Not content. Use real lists, tables and words. (A single `---` before the signature is structure, not decoration.) |
| Animated or "scroll" content, carousels, tabs | Put every panel's content in order, one after another, under its own H3. |
| Tracking pixels, embeds, iframes, HTML `<div>` wrappers | Plain Markdown only. A video becomes a link with its title and length: `[Watch: Durable execution in 5 minutes (5:12)](…)`. |

## 11. Example: a blog post, web vs Markdown
On the web this post is a dark hero (starfield, glow, `BLOG` eyebrow, a Light headline with "explained" in mint, the author line), a body with a code window, a diagram, a NOTE panel, a lime "Start free" button and the site footer.

The same post as Markdown (sample copy, not approved for publishing):

````md
---
title: "Durable execution, explained"
description: "What durable execution is, why it matters and how Temporal runs your code to completion."
canonical: "https://temporal.io/blog/durable-execution-explained"
type: blog
products: [temporal-oss, temporal-cloud]
topics: [durable-execution, workflows]
sdks: [typescript]
published: 2026-11-28
updated: 2026-11-28
authors: ["First Last"]
lang: en
---

# Durable execution, explained

Durable execution means your code runs to completion, even when servers crash, networks fail or a step takes days. This post explains the idea and shows a first Workflow in TypeScript.

## What durable execution means

A Temporal Workflow is ordinary code. Temporal records every step it takes, so if the process stops, another Worker picks up the Workflow and continues from the same point.

![Diagram: a Worker crashes mid-Workflow and a second Worker resumes it from the last recorded step](https://temporal.io/images/blog/durable-execution-resume.png)

*Figure 1. A Workflow resumes on a new Worker after a crash.*

1. The Workflow starts on Worker A and completes step 1.
2. Worker A crashes during step 2.
3. Worker B replays the recorded history and continues step 2.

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

## Next steps

[Start free on Temporal Cloud](https://temporal.io/get-cloud) or [run Temporal locally](https://docs.temporal.io/develop).

---

Temporal · <https://temporal.io/blog/durable-execution-explained>
````

What changed from the web page:
- the `BLOG` eyebrow became `type: blog`; the mint highlight disappeared and the headline reads as a sentence;
- the hero image, grain, glows and grid were dropped with no placeholder;
- the diagram kept its meaning twice: as alt text and as a numbered list;
- the code window lost its chrome, kept its file name as inline code and got a `typescript` tag;
- the lime button became one sentence with the primary link first;
- the site footer became the signature line.

## Checklist before a page ships as Markdown
- [ ] Frontmatter has `title`, `description`, `canonical`, `type`, `products`, `updated`.
- [ ] One H1, the same as `title`; no skipped heading levels; sentence case.
- [ ] Every fence has a language tag; commands have no `$`.
- [ ] Every content image has alt text; every diagram or chart is also in text.
- [ ] One primary CTA as a sentence; absolute URLs; no "click here".
- [ ] No emoji, decorative symbols, ASCII art, HTML wrappers or visual references.
- [ ] Ends with `---` and the signature line.

## Not decided yet
- The whole file is a draft until the web and content teams confirm it.
- Product tag list and slugs (`temporal-cloud`, `temporal-oss`, `temporal-sdk`, `none`).
- Capitalisation of Temporal concepts (Workflow, Activity, Worker) in marketing copy, pending the voice rules (rule 34).
- SDK order in multi-language samples.
- The exact signature line format and whether it includes the page's last-updated date.
- How the `.md` endpoints are served (URL pattern, `llms.txt` index) is an engineering decision, not a brand one.
