import Link from "next/link";
import { PageHeader, Section, FigmaFigure, Rules } from "@/components/ui";

export const metadata = { title: "Ziggy" };

export default function ZiggyPage() {
  return (
    <>
      <PageHeader eyebrow="Foundations · Mascot" title="Ziggy">
        <p>
          Ziggy is the Temporal mascot: a soft 3D tardigrade in lavender with pink cheeks. Ziggy belongs only to the{" "}
          <Link href="/style-dna/">Community / DevRel register</Link>. The renders in Figma are the approved set (team decision, 2026-11-28):
          use them as they are.
        </p>
      </PageHeader>

      <Section title="Approved renders and rules" eyebrow="Figma · 04 Foundations › 11 Ziggy">
        <FigmaFigure tall src="/figma/foundations-ziggy.webp" alt="Ziggy page: three hero renders, twenty approved poses, Ziggy peeking into a community ad, and the do and don't rules" caption="04 Foundations › 11 Ziggy (scroll)" node="127:10171" />
      </Section>

      <Section title="Rules" eyebrow="Dos and don'ts">
        <Rules kind="do" items={[
          "Use Ziggy only in Community / DevRel assets: meetups, Replay, hackathons, open source, contributors, community posts.",
          "Use the approved renders as they are, in their original colours and proportions.",
          "Give Ziggy a dark space scene: starfield, glows, brand palette. Ziggy can peek in from an edge or float.",
          "One Ziggy per asset, large enough to read as a character, away from the logo clear space and text.",
        ]} />
        <Rules kind="dont" items={[
          "Use Ziggy in Enterprise assets (product, sales, buyer webinars, one-pagers).",
          "Redraw, trace, recolour, flatten into 2D or vector, or change the proportions.",
          "Show Ziggy damaged, glitched, cut up, outlined or in another illustration style.",
          "Generate new poses or edit a render with AI without approval from the brand team.",
          "Put text or graphic elements across Ziggy, or crop through the face.",
        ]} />
      </Section>
    </>
  );
}
