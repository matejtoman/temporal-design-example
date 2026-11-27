import type { ReactNode } from "react";
import { asset } from "@/lib/asset";

// Live, token-driven version of the Cosmic Pop style DNA (docs/style-dna.md):
// near-black base + real starfield (holographic light in Light mode), thin grid on one side
// with scattered colored nodes and crosshairs, one pink orbit arc, grain over the background.
const NODES: [number, number, "teal" | "yellow" | "pink" | "orange"][] = [
  [1, 1, "teal"], [3, 1, "yellow"], [2, 2, "teal"], [5, 2, "pink"], [1, 3, "orange"], [4, 3, "teal"], [6, 4, "teal"], [3, 4, "yellow"],
];
const MARKS: [number, number][] = [[0, 0], [4, 1], [2, 4]];

export function DnaStage({ children, minHeight = 520, className = "" }: { children?: ReactNode; minHeight?: number; className?: string }) {
  return (
    <div className={`dna-stage ${className}`} style={{ minHeight }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="dna-atmos dna-atmos-dark" src={asset("/figma/atmos-starfield.jpg")} alt="" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="dna-atmos dna-atmos-light" src={asset("/figma/atmos-holo.jpg")} alt="" aria-hidden="true" />
      <div className="dna-glow" aria-hidden="true" />
      <div className="dna-grid" aria-hidden="true">
        {NODES.map(([x, y, c], i) => (
          <span key={i} className="dna-node" style={{ left: `calc(${x} * var(--cell) - 3.5px)`, top: `calc(${y} * var(--cell) - 3.5px)`, background: `var(--color-node-${c})` }} />
        ))}
        {MARKS.map(([x, y], i) => (
          <span key={i} className="dna-cross" style={{ left: `calc(${x} * var(--cell) - 6px)`, top: `calc(${y} * var(--cell) - 6px)` }} />
        ))}
      </div>
      <div className="dna-orbit" aria-hidden="true"><span className="dna-orbit-mark" /></div>
      <div className="dna-grain" aria-hidden="true" />
      <div className="dna-content">{children}</div>
    </div>
  );
}

/** One highlighted word: mint text on dark (blue on light), or a lime box. */
export function Hl({ children, box }: { children: ReactNode; box?: boolean }) {
  return <span className={box ? "hl-box" : "hl"}>{children}</span>;
}
