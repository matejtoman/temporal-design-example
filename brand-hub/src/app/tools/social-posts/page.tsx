import Link from "next/link";
import { Callout, PageHeader, Rules, Section, Status } from "@/components/ui";

export const metadata = { title: "Social posts" };

// Placeholder sizes: the team will replace them with the real, per-platform sizes.
// Keep in sync with skills/temporal-asset/catalog/formats.json once confirmed.
const POSTS: [string, string, string, string][] = [
  ["Feed post, square", "1080×1080", "LinkedIn, Instagram, Facebook", "SO-01, SO-05, EV-05"],
  ["Feed post, portrait 4:5", "1080×1350", "LinkedIn, Instagram, Facebook", "SO-02, SO-06, EV-04"],
  ["Story / vertical video cover", "1080×1920", "Instagram, LinkedIn", "SO-03, EV-06"],
  ["Feed post, landscape", "1200×627", "LinkedIn, X", "EV-07"],
  ["Profile cover", "1584×396 · 1500×500", "LinkedIn · X", "—"],
];

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Tools · 03" title="Social posts">
        <p>Images posted directly to a social feed or a story. They are not share images for web pages: for those, use the <Link href="/tools/social-card/">social share card</Link>.</p>
      </PageHeader>

      <Section title="Sizes" eyebrow="To confirm">
        <Callout tone="draft">These sizes are placeholders until the team adds the real ones per platform.</Callout>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Format</th><th>Size (px)</th><th>Platforms</th><th>Figma recipes</th><th>Status</th></tr></thead>
            <tbody>
              {POSTS.map((r) => (
                <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i ? "muted" : ""}>{c}</td>)}<td><Status s="Draft" /></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Rules" eyebrow="Dos and don'ts">
        <Rules items={[
          "One message: a headline and at most one supporting line.",
          "Show the facts on event posts: date, time with time zone, place.",
          "Keep text out of the platform UI: 250 px at the top and the bottom of stories.",
        ]} />
        <Rules kind="dont" items={[
          "No CTA button in the image. The post itself is the click, so the CTA goes in the post copy.",
          "No URLs, hashtags, @handles or emoji in the image.",
          "Don't scale one design to every size. Build each size from its layout.",
        ]} />
      </Section>

      <Section title="Make one" eyebrow="How">
        <p className="ts-body-m">Ask the <Link href="/">Brand Agent</Link> for the format you need, or start from the matching recipe in the Figma file (page 08 · Applications).</p>
      </Section>
    </>
  );
}
