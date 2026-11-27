// WCAG 2.x contrast math, ported from figma-plugins/contrast-check/core.js.
export type RGB = { r: number; g: number; b: number };

function srgbToLinear(c: number) {
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
export function luminance(rgb: RGB) {
  return 0.2126 * srgbToLinear(rgb.r) + 0.7152 * srgbToLinear(rgb.g) + 0.0722 * srgbToLinear(rgb.b);
}
export function contrastRatio(a: RGB, b: RGB) {
  const la = luminance(a), lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
export function blend(top: RGB, alpha: number, bottom: RGB): RGB {
  return {
    r: top.r * alpha + bottom.r * (1 - alpha),
    g: top.g * alpha + bottom.g * (1 - alpha),
    b: top.b * alpha + bottom.b * (1 - alpha),
  };
}
/** Large = 24px+, or 18.66px+ at weight 700+. */
export function requiredRatio(fontSize: number, fontWeight: number, level: "AA" | "AAA") {
  const large = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
  if (level === "AAA") return large ? 4.5 : 7;
  return large ? 3 : 4.5;
}
/** Parse "#RGB", "#RRGGBB" or "#RRGGBBAA" into 0–1 channels plus alpha. */
export function parseHex(input: string): (RGB & { a: number }) | null {
  let h = input.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3,4}$/i.test(h)) h = h.split("").map((c) => c + c).join("");
  if (!/^([0-9a-f]{6}|[0-9a-f]{8})$/i.test(h)) return null;
  const n = (i: number) => parseInt(h.slice(i, i + 2), 16) / 255;
  return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) : 1 };
}
/** Ratio of a (possibly translucent) foreground over an opaque background. */
export function ratioOf(fgHex: string, bgHex: string): number | null {
  const fg = parseHex(fgHex), bg = parseHex(bgHex);
  if (!fg || !bg) return null;
  return contrastRatio(fg.a < 1 ? blend(fg, fg.a, bg) : fg, bg);
}
