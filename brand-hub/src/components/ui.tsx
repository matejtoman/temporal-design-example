import type { ReactNode } from "react";
import { figmaUrl } from "@/lib/figma";
import { figmaImage } from "@/lib/figma-image";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="page-header">
      <p className="eyebrow ts-eyebrow-l">{eyebrow}</p>
      <h1 className="ts-headline-h1 page-title">{title}</h1>
      {children && <div className="lead ts-body-l">{children}</div>}
    </header>
  );
}

export function Section({ title, eyebrow, children, id }: { title: string; eyebrow?: string; children: ReactNode; id?: string }) {
  return (
    <section className="section" id={id}>
      {eyebrow && <p className="eyebrow ts-eyebrow-s">{eyebrow}</p>}
      <h2 className="ts-headline-h3 section-title">{title}</h2>
      {children}
    </section>
  );
}

export function FigmaLink({ node, label = "Open in Figma" }: { node: string; label?: string }) {
  return (
    <a className="figma-link ts-eyebrow-s" href={figmaUrl(node)} target="_blank" rel="noreferrer">
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

export function FigmaFigure({
  src, alt, caption, node, tall,
}: { src: string; alt: string; caption?: string; node: string; tall?: boolean }) {
  const img = figmaImage(src);
  return (
    <figure className={`figma-figure ${tall ? "tall" : ""}`}>
      <a href={img.full} target="_blank" rel="noreferrer" className="figma-img-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img.src} srcSet={img.srcSet} width={img.width} height={img.height} alt={alt} loading="lazy" decoding="async" />
      </a>
      <figcaption>
        <span className="ts-body-s">{caption}</span>
        <FigmaLink node={node} />
      </figcaption>
    </figure>
  );
}

export function Rules({ items, kind = "do" }: { items: ReactNode[]; kind?: "do" | "dont" | "note" }) {
  return (
    <ul className={`rules rules-${kind}`}>
      {items.map((it, i) => (
        <li key={i} className="ts-body-m">
          <span className="rule-mark ts-eyebrow-s" aria-hidden="true">{kind === "do" ? "Do" : kind === "dont" ? "Don't" : "Note"}</span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function Status({ s }: { s: "Defined" | "Draft" | "Missing" }) {
  return <span className={`chip chip-${s.toLowerCase()}`}>{s}</span>;
}

export function Callout({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "draft" | "missing" }) {
  return <div className={`callout callout-${tone} ts-body-s`}>{children}</div>;
}
