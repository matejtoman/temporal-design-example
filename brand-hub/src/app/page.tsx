import Link from "next/link";
import { BrandAgent } from "@/components/BrandAgent";
import { Logo } from "@/components/Logo";
import { DnaStage, Hl } from "@/components/DnaStage";

const QUICK = [
  { href: "/style-dna/", t: "Style DNA", d: "What makes an asset look like Temporal, in 8 moves." },
  { href: "/logo/", t: "Logo", d: "Official SVG and PNG, clear space, don'ts." },
  { href: "/color/", t: "Color", d: "Palette, Dark/Light tokens, contrast checker." },
  { href: "/typography/", t: "Typography", d: "All 28 text styles, web vs slides vs print." },
  { href: "/templates/", t: "Templates", d: "20 recipes: events, social, one-pagers, headers." },
  { href: "/tools/social-card/", t: "Social share card", d: "Share image for web pages, export PNG." },
  { href: "/tools/logo-exporter/", t: "Logo exporter", d: "Any variant, color, size and ratio." },
  { href: "/tools/email-signature/", t: "Email signature", d: "Fill in, copy, paste into Gmail." },
  ];

export default function Home() {
  return (
    <>
      <DnaStage minHeight={560}>
        <Logo height={36} />
        <p className="eyebrow ts-eyebrow-l">Temporal Brand Hub</p>
        <h1 className="ts-display-l page-title" style={{ fontSize: "clamp(44px, 7vw, 96px)" }}>Cosmic <Hl>Pop</Hl></h1>
        <p className="ts-body-l muted">
          Temporal is durable execution: code that keeps running across time and space, through crashes, outages
          and restarts. Our brand tells that story as space: a near-black sky full of real stars, a thin grid with
          bright nodes, one orbit, and a single highlighted word.
        </p>
        <div className="btn-row">
          <a className="btn btn-primary" href="#brand-agent">Make an asset</a>
          <Link className="btn btn-secondary" href="/style-dna/">See the style DNA</Link>
        </div>
      </DnaStage>

      <section className="section">
        <h2 className="ts-headline-h3 section-title">The brand in four lines</h2>
        <div className="grid grid-4">
          {[
            ["Near-black base", "Near-black (Night 900) carries about 70% of every layout, with a real starfield, thin grid and grain. Light mode uses a holographic wash over Moonlight White."],
            ["Pop accents", "Aurora Lime is the signature. Blue, violet, pink, orange, yellow, lilac and sage pop on top."],
            ["Thin grid, nodes, orbit", "A hairline grid on one side with small teal, yellow, pink and orange nodes, crossed by one large orbit seen from the side."],
            ["Geometric space collage", "Colour blocks, an asteroid, labels and tickets add playful layers, kept geometric."],
          ].map(([t, d]) => (
            <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="ts-headline-h3 section-title">Quick links</h2>
        <div className="grid grid-4">
          {QUICK.map((q) => (
            <Link className="card" href={q.href} key={q.href}>
              <h3>{q.t} <span aria-hidden="true">→</span></h3>
              <p>{q.d}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <BrandAgent />
      </section>
    </>
  );
}
