import tokens from "@/tokens/tokens.json";

export type Mode = "dark" | "light";
type ColorMap = Record<string, string>;

export const primitives = tokens.color.primitives as ColorMap;
export const semantic = { dark: tokens.color.dark as ColorMap, light: tokens.color.light as ColorMap };
export const colorDescriptions = tokens.color.descriptions as Record<string, string>;
export const sizes = tokens.size as Record<string, number>;
export const textStyles = tokens.textStyles as Record<
  string,
  { fontFamily: string; fontStyle: string; fontSize: number; lineHeight: number; letterSpacingEm: number; textCase: string; description?: string }
>;

/** Resolved value of a semantic token, e.g. hex("color/accent/primary", "dark"). */
export function hex(name: string, mode: Mode = "dark"): string {
  return semantic[mode][name] ?? primitives[name];
}

/** "color/text/on-dark" → "var(--color-text-on-dark)" */
export function cssVar(name: string): string {
  return `var(--${name.replace(/\//g, "-")})`;
}
/** "brand/aurora-lime" → "var(--prim-brand-aurora-lime)" */
export function primVar(name: string): string {
  return `var(--prim-${name.replace(/\//g, "-")})`;
}
/** Text style name → class from tokens.css, e.g. "Headline/H2 Bold" → "ts-headline-h2-bold". */
export function tsClass(name: string): string {
  return "ts-" + name.toLowerCase().replace(/[\/\s]+/g, "-");
}

export const BRAND_COLORS: { token: string; name: string; role: string }[] = [
  { token: "brand/deep-space", name: "Deep Space", role: "Base. 70% of most layouts." },
  { token: "brand/moonlight-white", name: "Moonlight White", role: "Text on dark, light canvas." },
  { token: "brand/aurora-lime", name: "Aurora Lime", role: "Signature pop. Buttons, big fills, highlights." },
  { token: "brand/neptune-blue", name: "Neptune Blue", role: "Secondary field color. Accent text on light." },
  { token: "brand/nebula-violet", name: "Nebula Violet", role: "Secondary field color." },
  { token: "brand/solar-yellow", name: "Solar Yellow", role: "Pop accent." },
  { token: "brand/mars-orange", name: "Mars Orange", role: "Pop accent." },
  { token: "brand/supernova-pink", name: "Supernova Pink", role: "Pop accent." },
  { token: "brand/stardust-lilac", name: "Stardust Lilac", role: "Soft pop accent." },
  { token: "brand/moondust-sage", name: "Moondust Sage", role: "Soft neutral field." },
];
