import Link from "next/link";
import { BrandAgent } from "@/components/BrandAgent";
import { Logo } from "@/components/Logo";

const QUICK = [
  { href: "/logo/", t: "Logo", d: "Official SVG and PNG, clear space, don'ts." },
  { href: "/color/", t: "Color", d: "Palette, Dark/Light tokens, contrast checker." },
  { href: "/typography/", t: "Typography", d: "All 28 text styles, web vs slides vs print." },
  { href: "/templates/", t: "Templates", d: "20 recipes: events, social, one-pagers, headers." },
  { href: "/tools/social-card/", t: "Social card", d: "LinkedIn and square cards, export PNG." },
  { href: "/tools/logo-exporter/", t: "Logo exporter", d: "Any variant, color, size and ratio." },
  { href: "/tools/email-signature/", t: "Email signature", d: "Fill in, copy, paste into Gmail." },
  { href: "/accessibility/", t: "Accessibility", d: "WCAG 2.2 AA rules every asset meets." },
];

export default function Home() {
  return (
    <>
      <section className="hero-band">
        <div className="orb" aria-hidden="true" />
        <div className="ring" aria-hidden="true" />
        <div className="planet" aria-hidden="true" />
        <div style={{ position: "relative", display: "grid", gap: "var(--spacing-lg)", maxWidth: 720 }}>
          <Logo height={36} mark="var(--color-accent-signal)" />
          <p className="eyebrow ts-eyebrow-l">Temporal Brand Hub</p>
          <h1 className="ts-display-l page-title" style={{ fontSize: "clamp(44px, 7vw, 96px)" }}>Cosmic Pop</h1>
          <p className="ts-body-l muted">
            Temporal is durable execution: code that keeps running across time and space, through crashes, outages
            and restarts. Our brand tells that story as space: a deep-space base, bright pop accents, grids,
            orbits and retro-future collage.
          </p>
          <div className="btn-row">
            <a className="btn btn-primary" href="#brand-agent">Make an asset</a>
            <Link className="btn btn-secondary" href="/templates/">Browse templates</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="ts-headline-h3 section-title">The brand in four lines</h2>
        <div className="grid grid-4">
          {[
            ["Near-black base", "Near-black (Night 900) carries about 70% of every layout, with a real starfield, thin grid and grain. Light mode uses a holographic wash over Moonlight White."],
            ["Pop accents", "Aurora Lime is the signature. Blue, violet, pink, orange, yellow, lilac and sage pop on top."],
            ["Grids and orbits", "Node grids, horizon planes and orbit lines give structure and motion."],
            ["Vintage space collage", "Cutouts, tape and labels add warmth and a human, handmade edge."],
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
