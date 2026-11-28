import { PageHeader, Section, Rules, Callout, FigmaLink } from "@/components/ui";

export const metadata = { title: "Markdown" };

const FRONTMATTER = `---
title: "Durable execution, explained"
description: "What durable execution is, why it matters and how Temporal runs your code to completion."
canonical: "https://temporal.io/blog/durable-execution-explained"
type: blog
products: [temporal-oss, temporal-cloud]
sdks: [typescript]
published: 2026-11-28
updated: 2026-11-28
lang: en
---`;

const EXAMPLE = `# Durable execution, explained

Durable execution means your code runs to completion, even when servers crash, networks fail or a step takes days.

## A first Workflow

\`workflows.ts\`

\`\`\`typescript
export async function welcome(email: string): Promise<void> {
  await sendEmail(email);
}
\`\`\`

> [!NOTE]
> Workflow code must be deterministic. Put network calls in Activities.

## Next steps

[Start free on Temporal Cloud](https://temporal.io/get-cloud) or [run Temporal locally](https://docs.temporal.io/develop).

---

Temporal · <https://temporal.io/blog/durable-execution-explained>`;

export default function MarkdownPage() {
  return (
    <>
      <PageHeader eyebrow="Rules · 04" title="Markdown">
        <p><span className="chip chip-draft">Draft</span> &nbsp;Every temporal.io page is also served as Markdown, for LLMs, agents and <code>.md</code> URLs. Without colour, images or layout, the brand is structure, words and code.</p>
      </PageHeader>
      <p className="ts-body-s muted">Source: <code>docs/markdown.md</code> · <FigmaLink node="111:1899" label="Foundations / 09 Markdown ↗" /></p>

      <Callout tone="draft"><strong>Draft.</strong> The web and content teams still have to confirm the product tags, the signature line and the SDK order in code samples.</Callout>

      <Section title="Four principles" eyebrow="The idea">
        <div className="grid grid-2">
          {[["Complete", "Everything a reader needs is in the text. Nothing lives only in an image, a colour or a hover state."], ["Calm", "One H1, a short lead, clean sections. The plain-text version of empty dark space."], ["Exact", "Correct names, code that runs, absolute links. An agent will act on what it reads."], ["Plain", "No emoji, no ASCII art, no ★ or → bullets, no fake buttons."]].map(([t, d]) => (
            <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </Section>

      <Section title="Web element → Markdown" eyebrow="Mapping">
        <div className="table-wrap"><table className="table">
          <thead><tr><th>On the web</th><th>In Markdown</th></tr></thead>
          <tbody>
            {[["Page headline (Light, one word in mint)", "One H1 in sentence case, no highlight, no bold"], ["Eyebrow label (WEBINAR, BLOG)", "type: in frontmatter, not visible text"], ["Logo and footer", "The word Temporal, and a signature line: --- then “Temporal · <canonical URL>”"], ["Lime CTA button", "One sentence with the link first: [Start free on Temporal Cloud](…)"], ["Code window", "Fenced block with a language tag (typescript, go, bash…); file name as inline code above"], ["Info panel", "GitHub alert: > [!NOTE], [!TIP], [!IMPORTANT], [!WARNING], [!CAUTION]"], ["Diagram or chart", "Image with meaningful alt text, plus the steps or data as a list or table"], ["Ticks and dots in tables", "Yes / No / Partly"], ["Starfield, grain, glows, grid, orbit, pixel blocks", "Dropped, with no placeholder"]].map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="muted">{r[1]}</td></tr>)}
          </tbody>
        </table></div>
      </Section>

      <Section title="Frontmatter" eyebrow="Required: title, description, canonical, type, products, updated">
        <pre className="code">{FRONTMATTER}</pre>
        <p className="ts-body-s muted">Product tags (draft): temporal-cloud, temporal-oss, temporal-sdk, none. canonical is the web URL, never the .md URL.</p>
      </Section>

      <Section title="Example: a blog post" eyebrow="Body after the frontmatter (sample copy)">
        <pre className="code">{EXAMPLE}</pre>
      </Section>

      <Section title="Rules">
        <Rules kind="do" items={["One H1, the same as title; H2 and H3 without skipping levels; sentence case.", "Tag every code fence; shell commands have no $ prompt so they copy cleanly.", "Write the lead first: one or two sentences that say what the page is and who it's for.", "Use absolute https://temporal.io links with text that says what happens next.", "Write event times with a time zone: 10:00 PT / 18:00 GMT."]} />
        <Rules kind="dont" items={["Emoji, decorative Unicode, ASCII logos or box drawings.", "“Click here”, “see the diagram on the right”, “scroll down” or any other visual reference.", "Bold or caps links made to look like buttons.", "HTML wrappers, embeds, tracking pixels or images with empty alt."]} />
      </Section>
    </>
  );
}
