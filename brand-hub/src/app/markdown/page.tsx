import { PageHeader, Section, Rules, Callout, FigmaLink } from "@/components/ui";

export const metadata = { title: "Markdown" };

const FRONTMATTER = `---
title: Customer Stories | Temporal
description: How engineering teams run durable execution on Temporal.
url: https://temporal.io/customers
---`;

const EXAMPLE = `<!-- nav -->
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

\`Blog\` \`TypeScript\`

## A first Workflow

\`workflows.ts\`

\`\`\`typescript
export async function welcome(email: string): Promise<void> {
  await sendEmail(email);
}
\`\`\`

> [!NOTE]
> Workflow code must be deterministic. Put network calls in Activities.

[Start building for free](https://temporal.io/get-cloud)  ·  [Read the docs →](https://docs.temporal.io)

## For agents

This page is also served as markdown. Request it with \`Accept: text/markdown\` or append \`.md\` to the URL.

[Docs](https://docs.temporal.io) | [Pricing](https://temporal.io/pricing) | [Blog](https://temporal.io/blog)
© Temporal Technologies Inc. All rights reserved.`;

const FILTERS = `- Use Case: [ ] AI (26), [x] Financial Services (24), [x] High Tech (2)
- Deployment: [ ] Self-hosted (46), [x] Cloud (92)

| Customer   | Story                                    |
|------------|------------------------------------------|
| [Customer] | [Story title from the approved case study] |`;

export default function MarkdownPage() {
  return (
    <>
      <PageHeader eyebrow="Rules · 04" title="Markdown">
        <p><span className="chip chip-draft">Draft</span> &nbsp;Every temporal.io page has two renderings: HUMAN (the web page) and MACHINE (its Markdown, for agents, LLMs and <code>.md</code> URLs). In the MACHINE view the brand is mono text, syntax colour, one ASCII illustration and the HUMAN / MACHINE toggle.</p>
      </PageHeader>
      <p className="ts-body-s muted">Source: <code>docs/markdown.md</code> · <FigmaLink node="111:1899" label="Foundations / 09 Markdown ↗" /> · <FigmaLink node="102:5538" label="Reference mock (00 References) ↗" /></p>

      <Callout tone="draft"><strong>Draft.</strong> Still open: link colour (the reference uses blue, which fails contrast, so this draft uses signal mint), Space Mono vs JetBrains Mono, the ASCII conversion tool and the product tag slugs.</Callout>

      <Section title="HUMAN and MACHINE" eyebrow="Two renderings, one URL">
        <div className="table-wrap"><table className="table">
          <thead><tr><th></th><th>HUMAN</th><th>MACHINE</th></tr></thead>
          <tbody>
            {[["What", "The web page: starfield, grain, glows, Light headlines, lime buttons", "The Markdown source as mono text, with an ASCII illustration beside it"], ["For", "People browsing", "Agents, LLMs, developers who want the text"], ["How", "Open the URL", "The toggle, Accept: text/markdown, or .md appended to the URL"]].map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="muted">{r[1]}</td><td className="muted">{r[2]}</td></tr>)}
          </tbody>
        </table></div>
        <p>The <code>.md</code> file is exactly the MACHINE view&apos;s text column. The header, the ASCII illustration and the toggle are chrome and never go into the file.</p>
      </Section>

      <Section title="MACHINE view identity" eyebrow="Five elements">
        <div className="grid grid-2">
          {[["Mono, shown as source", "Space Mono throughout, one size. #, **, [ ](…) and | stay visible. No headline sizes."], ["Colour as syntax", "Clean color/bg/canvas, no grain or glow. Text in text/primary, markup and URLs in text/secondary, link text in accent/signal."], ["Header", "The word Temporal in mono, top left. A copy button top right. No logo image."], ["ASCII illustration", "One space object (planet, moon, asteroid) built from . : - = ! | #, top right and partly off the edge. A few + stars in node colours. Decorative, aria-hidden, never in the .md."], ["HUMAN / MACHINE toggle", "Bottom left, two mono uppercase segments with a status dot, sharp corners, hairline border on the active one, then the hint / | ⌘K. Keyboard reachable, aria-pressed."]].map(([t, d]) => (
            <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </Section>

      <Section title="Frontmatter" eyebrow="Required: title, description, url">
        <pre className="code">{FRONTMATTER}</pre>
        <p className="ts-body-s muted">title keeps “ | Temporal”; url is the canonical web URL, never the .md URL. Optional (draft): type, products, updated.</p>
      </Section>

      <Section title="Filters and index tables" eyebrow="Index pages">
        <pre className="code">{FILTERS}</pre>
        <p className="ts-body-s muted">Checkboxes with counts, one line per filter group; [x] means applied. Pad table columns so the pipes line up and the table reads unrendered.</p>
      </Section>

      <Section title="Example: a blog post" eyebrow="The .md an agent receives (sample copy)">
        <pre className="code">{EXAMPLE}</pre>
      </Section>

      <Section title="Rules">
        <Rules kind="do" items={["Nav as a nested list inside <!-- nav --> comments; utility links on one line with · between them.", "One H1; H2 for sections, H3 for items; no skipped levels.", "CTAs as link text on one line with · between them; “Read the story →” style links may end with →.", "Tags as inline code: `AI` `TypeScript`.", "End every page with the “For agents” section, the footer link row and the copyright line."]} />
        <Rules kind="dont" items={["Emoji, ★ ✓ ✗ ●, box-drawing characters or ASCII art inside the .md.", "“Click here”, “see the image on the right” or any other visual reference.", "Bold or capitalised links made to look like buttons.", "Blue link text in the MACHINE view: it fails contrast on dark."]} />
      </Section>
    </>
  );
}
