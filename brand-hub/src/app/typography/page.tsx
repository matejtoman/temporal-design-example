import { PageHeader, Section, FigmaLink, Rules, Callout } from "@/components/ui";
import { textStyles, tsClass } from "@/lib/tokens";

export const metadata = { title: "Typography" };

const GROUPS: { title: string; note: string; names: string[] }[] = [
  { title: "Web and social", note: "Default set for web pages, social posts, headers and one-pagers.", names: ["Display/XL", "Display/L", "Headline/H1", "Headline/H2", "Headline/H3", "Headline/H4", "Body/L", "Body/M", "Body/S", "Caption", "Eyebrow/L", "Eyebrow/S", "Label/Button", "Quote", "Stat/Number", "Mono/Code", "Mono/Display"] },
  { title: "Big and bold", note: "Print, backdrops, stat-led social and type-led layouts.", names: ["Display/Mega", "Display/XXL", "Display/L Bold", "Headline/H2 Bold"] },
  { title: "Slides", note: "Google Slides and keynotes at 1920×1080. Never use web styles on slides.", names: ["Slides/Display", "Slides/Stat", "Slides/Title", "Slides/Subtitle", "Slides/Body", "Slides/Label", "Slides/Footer"] },
];

const SAMPLE: Record<string, string> = {
  "Stat/Number": "99.99%", "Slides/Stat": "10×", "Display/Mega": "2026", "Display/XXL": "Replay",
  "Mono/Code": "await workflow.execute(order)", "Mono/Display": "Durable", "Label/Button": "Get started",
  "Quote": "“It just keeps running.”", "Eyebrow/L": "Durable execution", "Eyebrow/S": "Workflow · v1.2", "Slides/Label": "Section 02", "Slides/Footer": "Temporal · Replay 2026",
};
const WEIGHT: Record<string, number> = { Light: 300, Regular: 400, Medium: 500, "Semi Bold": 600, Bold: 700 };

const GUIDE: [string, string, string, string, string][] = [
  ["Headline", "Headline/H1–H2 (72/56)", "Display/L–XL (96/120)", "Slides/Title 72", "Headline/H2 56 · Display/XXL on posters"],
  ["Lead / subhead", "Body/L 22", "Body/L 22 or Headline/H4 28", "Slides/Subtitle 40", "Body/M 18"],
  ["Body", "Body/M 18 (mobile Body/S 15)", "Body/L 22: feeds shrink posts to ~35%", "Slides/Body 30", "Body/S 15 (never smaller)"],
  ["Labels", "Eyebrow/L 16 · Eyebrow/S 12", "Eyebrow/L 16", "Slides/Label 22", "Eyebrow/S 12"],
  ["Smallest allowed", "12 px", "12 px at export size (aim 24+)", "Slides/Footer 18", "6 pt (8 px at 96 ppi)"],
];

export default function TypographyPage() {
  return (
    <>
      <PageHeader eyebrow="Foundations · 03" title="Typography">
        <p>Light, large headlines with Space Mono eyebrows. Every style below is rendered live from <code>tokens.css</code>, so what you see is what ships.</p>
      </PageHeader>
      <Callout tone="draft">
        Brand font is <strong>Aeonik</strong>. Until it is licensed for web and available to our tools, everything uses <strong>Inter</strong> (sans) and <strong>Space Mono</strong> (eyebrows, code). The swap happens in one place (<code>--font-sans</code> and the Figma text styles). <FigmaLink node="16:13959" />
      </Callout>

      <Section title="Which style where" eyebrow="Web vs social vs slides vs print">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Role</th><th>Web</th><th>Social</th><th>Slides</th><th>Print / one-pager</th></tr></thead>
            <tbody>{GUIDE.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i ? "muted" : ""}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <Rules kind="do" items={[
          "Hierarchy, in order: eyebrow → headline → body → action → caption.",
          "Headlines in sentence case, Light weight. Eyebrows always uppercase Space Mono.",
          "Keep body lines to 60–75 characters.",
        ]} />
        <Rules kind="dont" items={["Don't use bold for whole headlines (use the Bold styles only in type-led layouts).", "Don't override web styles to make slides: use Slides/*."]} />
      </Section>

      {GROUPS.map((g) => (
        <Section key={g.title} title={g.title} eyebrow="Text styles">
          <p>{g.note}</p>
          <div>
            {g.names.map((n) => {
              const s = textStyles[n];
              if (!s) return null;
              return (
                <div className="specimen" key={n}>
                  <div className="specimen-meta">
                    <strong>{n}</strong>
                    <span>{s.fontFamily} {s.fontStyle} · {s.fontSize}/{Math.round(s.fontSize * s.lineHeight)}</span>
                    <span>Tracking {Math.round(s.letterSpacingEm * 1000) / 10}%{s.textCase === "UPPER" ? " · Uppercase" : ""}</span>
                    <code style={{ fontSize: 11 }}>.{tsClass(n)}</code>
                    {s.description && <span>{s.description}</span>}
                  </div>
                  <div className={`specimen-sample ${tsClass(n)}`} style={{ fontWeight: WEIGHT[s.fontStyle] }}>
                    {SAMPLE[n] ?? (s.fontSize > 60 ? "Keeps running" : "Durable execution for the code that runs your business")}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>
      ))}
    </>
  );
}
