import Link from "next/link";
import { PageHeader, Section, Callout } from "@/components/ui";

export const metadata = { title: "Voice & tone" };

export default function VoicePage() {
  return (
    <>
      <PageHeader eyebrow="Rules · 03" title="Voice & tone">
        <p><span className="chip chip-missing">Missing</span> &nbsp;To be defined. Nothing on this page is approved yet.</p>
      </PageHeader>
      <Callout tone="missing">
        <strong>Missing, to be defined.</strong> Tone of voice and copy rules are rule 34 in the <Link href="/rules/">Rules index</Link>, status Missing. Until they exist, write plainly and check copy with the content team.
      </Callout>
      <Section title="What this page will hold" eyebrow="Placeholder">
        <div className="grid grid-2">
          {[["Voice principles", "3–4 traits with “this, not that” examples."], ["Tone by channel", "Web, social, events, docs, sales decks."], ["Words we use", "Durable execution, Workflow, Activity, Temporal Cloud: capitalization and definitions."], ["Words we avoid", "Hype, jargon, competitor names."], ["Headline formulas", "Patterns that fit the Cosmic Pop layouts (short, 3–6 words)."], ["Examples", "Before / after rewrites."]].map(([t, d]) => (
            <div className="card" key={t} style={{ borderStyle: "dashed" }}><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </Section>
    </>
  );
}
