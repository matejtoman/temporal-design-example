"use client";
import type { LogoColor, LogoType } from "@/data/logo";
import { buildLogoSvg, logoFills } from "@/lib/logo-svg";
import { downloadBlob, downloadText, svgToPng } from "@/lib/download";

export function LogoDownload({ type, color }: { type: LogoType; color: LogoColor }) {
  const name = `temporal-${type === "full" ? "logo" : "mark"}-${color}`;
  const fills = logoFills(color);
  return (
    <div className="btn-row">
      <button
        className="btn btn-secondary"
        style={{ padding: "8px 14px", fontSize: 13 }}
        onClick={() => downloadText(buildLogoSvg({ type, ...fills, width: type === "full" ? 692 : 176 }).svg, `${name}.svg`)}
      >
        SVG
      </button>
      <button
        className="btn btn-secondary"
        style={{ padding: "8px 14px", fontSize: 13 }}
        onClick={async () => {
          const { svg, width, height } = buildLogoSvg({ type, ...fills, width: type === "full" ? 1384 : 352 });
          downloadBlob(await svgToPng(svg, width, height), `${name}@2x.png`);
        }}
      >
        PNG
      </button>
    </div>
  );
}
