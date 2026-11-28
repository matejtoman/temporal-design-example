import Link from "next/link";
import { PageHeader, Section, FigmaFigure, FigmaLink, Rules, Callout, Status } from "@/components/ui";
import { Logo } from "@/components/Logo";
import { LogoDownload } from "@/components/LogoDownload";
import { LOGO_VARIANTS } from "@/data/logo";

export const metadata = { title: "Logo" };

const FILL = {
  "on-dark": { mark: "var(--color-text-on-dark)", word: "var(--color-text-on-dark)", stage: "stage-dark" },
  "on-light": { mark: "var(--color-text-on-light)", word: "var(--color-text-on-light)", stage: "stage-light" },
  accent: { mark: "var(--color-accent-primary)", word: "var(--color-text-on-dark)", stage: "stage-deep" },
} as const;

export default function LogoPage() {
  return (
    <>
      <PageHeader eyebrow="Foundations · 01" title="Logo">
        <p>
          The Temporal logo is the orbit mark plus the wordmark. Use the files here, never retype or redraw it.
          Pick <strong>On dark</strong> on dark backgrounds, <strong>On light</strong> on light ones, and
          <strong> Accent</strong> (lime mark) only on near-black.
        </p>
      </PageHeader>

      <Callout tone="draft">
        Source: Figma <code>Logo/Temporal</code> component set (16:3252), traced from the Deck vector. Check it against the
        official master SVG before printing or sending to partners. Clear space, minimum size and don&apos;ts below are
        <strong> drafts</strong>: rule 33 in the <Link href="/rules/">Rules index</Link> is still missing.
      </Callout>

      <Section title="Variants" eyebrow="Download">
        <div className="grid grid-3">
          {LOGO_VARIANTS.map((v) => {
            const f = FILL[v.color];
            return (
              <div className="logo-tile" key={v.figmaId}>
                <div className={`logo-stage ${f.stage}`}>
                  <Logo type={v.type} mark={f.mark} word={f.word} height={v.type === "full" ? 44 : 64} />
                </div>
                <div className="meta">
                  <span className="ts-body-s">{v.label}</span>
                  <LogoDownload type={v.type} color={v.color} />
                </div>
              </div>
            );
          })}
        </div>
        <p className="ts-body-s muted">
          Need another size, a background or a custom aspect ratio? Use the <Link href="/tools/logo-exporter/">logo exporter</Link>.{" "}
          <FigmaLink node="16:3252" />
        </p>
      </Section>

      <Section title="Clear space and minimum size" eyebrow="Draft">
        <div className="grid grid-2" style={{ alignItems: "center" }}>
          <div className="panel" style={{ display: "flex", justifyContent: "center", padding: "var(--spacing-2xl)" }}>
            <div style={{ position: "relative", padding: 22, outline: "var(--stroke-hairline) dashed var(--color-accent-signal)" }}>
              <Logo height={44} />
              <span className="ts-eyebrow-s" style={{ position: "absolute", top: 2, left: 4, color: "var(--color-text-accent)" }}>½x</span>
            </div>
          </div>
          <Rules
            kind="note"
            items={[
              <>Clear space: at least <strong>half the mark height (½x)</strong> on every side. Nothing else enters it, including other logos, and no grid line, node, orbit or other graphic element sits behind the logo: only the ground (base fill, starfield or holographic light, glow, grain).</>,
              <>Minimum size: full logo <strong>96 px wide</strong> on screen (25 mm in print). Below that, use the mark alone, at least <strong>24 px</strong>.</>,
              <>In nav bars and footers use the <strong>Auto</strong> color, which follows Dark/Light mode.</>,
            ]}
          />
        </div>
      </Section>

      <Section title="Don'ts" eyebrow="Draft">
        <div className="grid grid-3">
          {[
            ["Don't stretch or squash", { transform: "scaleX(1.5)" }],
            ["Don't rotate", { transform: "rotate(-12deg)" }],
            ["Don't recolor outside the variants", { filter: "none" }, "var(--color-accent-pink)"],
            ["Don't add shadows or effects", { filter: "drop-shadow(4px 4px 0 var(--color-accent-blue))" }],
            ["Don't use the lime mark on light", {}, "var(--color-accent-primary)", "stage-light"],
            ["Don't set it on busy imagery without a scrim", {}, undefined, "checker"],
          ].map(([label, style, color, stage]) => (
            <div className="logo-tile dont-tile" key={label as string}>
              <div className={`logo-stage ${(stage as string) || "stage-dark"}`}>
                <span className="chip chip-fail x">Don&apos;t</span>
                <div style={style as React.CSSProperties}>
                  <Logo height={36} mark={(color as string) || "var(--color-text-on-dark)"} word={stage === "stage-light" ? "var(--color-text-on-light)" : (color as string) || "var(--color-text-on-dark)"} />
                </div>
              </div>
              <div className="meta"><span className="ts-body-s">{label as string}</span><Status s="Draft" /></div>
            </div>
          ))}
        </div>
        <Rules kind="dont" items={["Don't rebuild the wordmark in Inter or any other font.", "Don't lock the logo up with a product name or tagline until a lockup rule exists."]} />
      </Section>

      <Section title="In Figma">
        <FigmaFigure src="/figma/comp-logo.webp" alt="Logo/Temporal component set in Figma: full and mark-only variants in four colors" caption="Components / 00b Logo (page 06)" node="16:3253" />
      </Section>
    </>
  );
}
