"use client";
import { useState } from "react";
import recipes from "@/data/recipes.json";
import { figmaUrl } from "@/lib/figma";
import { figmaImage } from "@/lib/figma-image";
import { CopyButton } from "./CopyButton";

type Recipe = (typeof recipes)[number];
const BOARDS = ["All", ...Array.from(new Set(recipes.map((r) => r.board)))];

function agentPrompt(r: Recipe) {
  return `Use the temporal-asset skill to make a new version of recipe ${r.id} "${r.title}" (${r.format}).\nRegister: ${r.register}.\nMessage: "<your headline>"\nKeep the recipe's grid, elements, color and type. Build 3 named variants, use only page 02–07 components, the official Logo/Temporal, and run the WCAG 2.2 AA contrast audit.`;
}

export function TemplateGallery() {
  const [board, setBoard] = useState("All");
  const list = recipes.filter((r) => board === "All" || r.board === board);
  return (
    <div style={{ display: "grid", gap: "var(--spacing-lg)" }}>
      <div className="seg" role="radiogroup" aria-label="Filter templates">
        {BOARDS.map((b) => (
          <label key={b}>
            <input type="radio" name="board" checked={board === b} onChange={() => setBoard(b)} />
            <span>{b} {b === "All" ? `(${recipes.length})` : `(${recipes.filter((r) => r.board === b).length})`}</span>
          </label>
        ))}
      </div>
      <div className="grid grid-3">
        {list.map((r) => {
          const img = figmaImage(`/figma/templates/${r.id}.webp`);
          return (
          <article className="tpl-card" key={r.id}>
            <a className="tpl-thumb" href={img.full} target="_blank" rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} srcSet={img.srcSet} width={img.width} height={img.height} alt={`Preview of ${r.title}`} loading="lazy" decoding="async" />
            </a>
            <div className="tpl-body">
              <span className="ts-eyebrow-s muted">Recipe · {r.id} · {r.register}</span>
              <h3>{r.title}</h3>
              <p className="ts-body-s muted">{r.format}</p>
              <p className="ts-body-s"><strong>Lead:</strong> {r.lead}</p>
              <details>
                <summary>Full recipe</summary>
                <dl>
                  <dt>Grid</dt><dd>{r.grid}</dd>
                  <dt>Elements</dt><dd>{r.elements}</dd>
                  <dt>Color</dt><dd>{r.color}</dd>
                  <dt>Type</dt><dd>{r.type}</dd>
                  <dt>Notes</dt><dd>{r.notes}</dd>
                </dl>
              </details>
              <div className="btn-row" style={{ marginTop: "var(--spacing-xs)" }}>
                <CopyButton text={agentPrompt(r)} label="Copy agent prompt" className="btn btn-secondary" />
                <a className="figma-link ts-eyebrow-s" href={figmaUrl(r.node)} target="_blank" rel="noreferrer">Open in Figma ↗</a>
              </div>
            </div>
          </article>
          );
        })}
      </div>
    </div>
  );
}
