import Link from "next/link";
import { PageHeader, Section, Rules, Callout, FigmaLink } from "@/components/ui";

export const metadata = { title: "Accessibility" };

export default function A11yPage() {
  return (
    <>
      <PageHeader eyebrow="Rules · 01" title="Accessibility">
        <p>Every Temporal marketing asset meets <strong>WCAG 2.2 level AA</strong>: readable contrast, legible sizes, meaning that never depends on color alone, visible focus on the web, useful alt text and calm motion.</p>
      </PageHeader>
      <p className="ts-body-s muted">Source: <FigmaLink node="16:15959" label="Foundations / 07 Accessibility ↗" /></p>

      <Section title="Contrast" eyebrow="Minimum ratios">
        <div className="grid grid-3">
          {[["4.5 : 1", "Normal text", "Any text under 24 px (under 18.66 px if bold): body, captions, eyebrows, buttons, footers, chart labels."], ["3 : 1", "Large text", "Text 24 px and up (18.66 px bold and up): headlines, display, stats. Aim for 4.5 where you can."], ["3 : 1", "Non-text", "Meaningful marks: icons, chart bars and lines, input borders, focus rings, outline-button strokes. Decoration is exempt."]].map(([n, t, d]) => (
            <div className="card" key={t}><span className="ts-headline-h2" style={{ fontSize: 48 }}>{n}</span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
        <p>Check any pair with the <Link href="/color/#contrast">contrast checker</Link>.</p>
      </Section>

      <Section title="Approved and forbidden pairs" eyebrow="From the contrast matrix">
        <div className="grid grid-3">
          <div className="card"><span className="chip chip-pass" style={{ width: "fit-content" }}>Any text · ≥ 4.5</span>
            <Rules kind="do" items={["Lime, Yellow, Pink, Lilac, Sage on Deep Space, Space 950, Space 800", "Orange on Deep Space (5.4) and Space 950 (6.1)", "White (on-dark) on Deep Space, Space 950/800, Neptune Blue (5.8), Nebula Violet (4.7)", "Lime (5.2) and Yellow (4.8) on Neptune Blue", "Dark (on-light) on Moonlight, Sage, Lime, Yellow, Pink, Lilac", "Neptune Blue (5.8) and Violet (4.7) on Moonlight", "Neptune Blue on Lime (5.2)"]} /></div>
          <div className="card"><span className="chip chip-draft" style={{ width: "fit-content" }}>Large text & marks · ≥ 3</span>
            <Rules kind="note" items={["Nebula Violet on Deep Space (3.2) and Space 950 (3.6)", "Lilac (3.9) and Sage (4.5 edge) on Neptune Blue", "Lime, Yellow, Lilac, Sage on Nebula Violet", "Neptune Blue (4.5 edge) and Violet (3.6) on Sage", "Nebula Violet on Lime (4.2)"]} /></div>
          <div className="card"><span className="chip chip-fail" style={{ width: "fit-content" }}>Forbidden · &lt; 3</span>
            <Rules kind="dont" items={["Neptune Blue on any dark background (2.3–2.9)", "Dark text on Neptune Blue (2.6) or on Space 800/950", "Orange or Pink on Neptune Blue or Nebula Violet", "Lime, Yellow, Lilac, Sage, Pink, Orange on Moonlight (1.1–2.8)", "Any pop color on another pop color", "White text on Lime, Sage, Yellow (1.1–1.3)"]} /></div>
        </div>
      </Section>

      <Section title="Minimum text sizes" eyebrow="Hard floors">
        <div className="table-wrap"><table className="table">
          <thead><tr><th>Format</th><th>Minimum</th><th>Default small style</th><th>Note</th></tr></thead>
          <tbody>
            {[["Web 1440 / 390", "12 px", "Caption 13 · Eyebrow/S 12", "Body text never below Body/S 15 on mobile."], ["Social 1080 posts", "12 px at export size", "Caption 13 · Eyebrow/L 16", "Feeds show posts at ~35%: aim for 24 px+ for anything that must be read."], ["Slides 1920", "18 px", "Slides/Footer 18", "Use Slides/* styles only."], ["Print, badges, signage", "6 pt (8 px at 96 ppi)", "Caption 13 (9.75 pt)", "Body 9 pt+ on badges; signage readable at 3 m ≈ 40 px cap height."]].map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i ? "muted" : ""}>{c}</td>)}</tr>)}
          </tbody>
        </table></div>
      </Section>

      <Section title="Never rely on color alone">
        <p>Status, categories and chart series always carry a label, icon or pattern as well as a color. About 1 in 12 men has a color vision deficiency.</p>
        <div className="grid grid-2">
          <div className="card"><span className="chip chip-fail" style={{ width: "fit-content" }}>Don&apos;t</span>
            <div style={{ display: "flex", gap: 12 }} aria-label="Three unlabeled colored dots">{["var(--color-accent-primary)", "var(--color-accent-orange)", "var(--color-accent-blue)"].map((c) => <span key={c} style={{ width: 16, height: 16, borderRadius: "50%", background: c }} />)}</div>
            <p>Dots in three colors with no labels. Meaning is lost for color-blind readers and in print.</p></div>
          <div className="card"><span className="chip chip-pass" style={{ width: "fit-content" }}>Do</span>
            <ul className="ts-body-s" style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 6 }}><li>✓ Completed</li><li>↻ Failed, retrying</li><li>◷ Scheduled</li></ul>
            <p>Color + icon + label. Each status reads in grayscale too.</p></div>
        </div>
      </Section>

      <Section title="Text on images needs a scrim">
        <p>Put <code>color/overlay/scrim</code> (72% Deep Space on dark, 80% white on light) behind any text on a photo, collage, gradient or texture, or move the text to a solid area.</p>
      </Section>

      <Section title="Focus states (web)">
        <p>Every link and button shows a visible focus ring when reached by keyboard: 3 px (<code>stroke/heavy</code>) in <code>color/accent/signal</code>, 2 px offset. Never remove outlines without a replacement. Try it: press Tab on this page.</p>
        <div className="btn-row"><button className="btn btn-primary">Get started</button><a className="btn btn-secondary" href="#main">Read the docs →</a></div>
      </Section>

      <Section title="Alt text">
        <p>Write alt text for meaning, not pixels. Under ~125 characters. Put it in the CMS, the social post and the slide notes.</p>
        <div className="table-wrap"><table className="table"><tbody>
          {[["Decorative", "Starfields, grids, noise, patterns, gradients, collage scraps: empty alt (alt=\"\")."], ["People & events", "Who, doing what, where: “Maya Chen presenting durable workflows on the Replay 2025 main stage.”"], ["Collage & key art", "The idea, not the pieces: “Collage of an asteroid drifting over a moon surface, the Replay 2026 key visual.”"], ["Charts & stats", "The number and the takeaway: “Bar chart: workflow failures dropped 92% after moving to Temporal.”"], ["Text in images", "Avoid baked-in text. If unavoidable, repeat every word in the alt text or caption."], ["Logos", "“Temporal” (or the partner name). Never “logo of Temporal”."]].map(([k, v]) => <tr key={k}><td style={{ width: 180 }}>{k}</td><td className="muted">{v}</td></tr>)}
        </tbody></table></div>
      </Section>

      <Section title="Motion">
        <Rules kind="do" items={["Honor prefers-reduced-motion: replace parallax, drifting and zooms with a fade or a still frame.", "UI transitions 150–400 ms; ambient loops slow (8 s+).", "Any animation that loops or runs longer than 5 s gets a pause control, or stops on its own.", "Captions on all video. Social GIFs loop 3 times at most; the message reads on the first frame.", "Slides: simple fade only. No auto-advancing slides at events without a presenter."]} />
        <Rules kind="dont" items={["Nothing flashes more than 3 times per second. No strobing starfields or glitch flicker."]} />
      </Section>

      <Section title="Audit tool">
        <Callout>The <strong>Contrast Check</strong> Figma plugin lives in this repo (<code>figma-plugins/contrast-check</code>). It scans every text layer on a page, resolves Dark/Light modes and stacked backgrounds, and returns pass / fail / check. Run it before every review and fix every fail. “Check” means text on an image or gradient: add a scrim and look by eye.</Callout>
      </Section>
    </>
  );
}
