import { MARK_PATH, WORDMARK_PATHS, FULL_VIEWBOX, MARK_VIEWBOX, type LogoType, type LogoColor } from "@/data/logo";
import { hex } from "@/lib/tokens";

/** Fill colors per variant, resolved from tokens (same mapping as the Figma component set). */
export function logoFills(color: LogoColor): { mark: string; word: string } {
  if (color === "on-light") return { mark: hex("color/text/on-light"), word: hex("color/text/on-light") };
  if (color === "accent") return { mark: hex("color/accent/primary"), word: hex("color/text/on-dark") };
  return { mark: hex("color/text/on-dark"), word: hex("color/text/on-dark") };
}

export type LogoSvgOptions = {
  type: LogoType;
  mark: string;
  word: string;
  /** Output canvas size in px. The logo is centred and scaled to fit inside the padding. */
  width?: number;
  height?: number;
  /** Padding around the logo, as a fraction of the mark height (clear space). */
  padding?: number;
  background?: string | null;
};

export function buildLogoSvg(o: LogoSvgOptions): { svg: string; width: number; height: number } {
  const vb = o.type === "full" ? FULL_VIEWBOX : MARK_VIEWBOX;
  const pad = (o.padding ?? 0) * vb.h;
  const innerW = vb.w + pad * 2, innerH = vb.h + pad * 2;
  const width = o.width ?? Math.round(innerW * 4);
  const height = o.height ?? Math.round((width * innerH) / innerW);
  // Fit the padded logo into the canvas, keeping its aspect ratio.
  const scale = Math.min(width / innerW, height / innerH);
  const tx = (width - vb.w * scale) / 2, ty = (height - vb.h * scale) / 2;
  const paths = [`<path d="${MARK_PATH}" fill="${o.mark}"/>`];
  if (o.type === "full") for (const d of WORDMARK_PATHS) paths.push(`<path d="${d}" fill="${o.word}"/>`);
  const bg = o.background ? `<rect width="${width}" height="${height}" fill="${o.background}"/>` : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${bg}<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${scale.toFixed(4)})">${paths.join("")}</g></svg>`;
  return { svg, width, height };
}
