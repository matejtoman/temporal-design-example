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
  { token: "night/900", name: "Night", role: "Base. Near-black, about 70% of most layouts." },
  { token: "brand/moonlight-white", name: "Moonlight White", role: "Text on dark, light canvas." },
  { token: "brand/aurora-lime", name: "Aurora Lime", role: "CTA buttons, tags, the highlight box. Not decoration." },
  { token: "brand/signal-mint", name: "Signal Mint", role: "The highlighted word on dark. Never on white." },
  { token: "brand/neptune-blue", name: "Neptune Blue", role: "Secondary field color. Accent text on light." },
  { token: "brand/nebula-violet", name: "Nebula Violet", role: "Secondary field color." },
  { token: "brand/solar-yellow", name: "Solar Yellow", role: "Pop accent." },
  { token: "brand/mars-orange", name: "Mars Orange", role: "Pop accent." },
  { token: "brand/supernova-pink", name: "Supernova Pink", role: "Pop accent." },
  { token: "brand/stardust-lilac", name: "Stardust Lilac", role: "Soft pop accent." },
  { token: "brand/moondust-sage", name: "Moondust Sage", role: "Soft neutral field." },
  { token: "brand/deep-space", name: "Deep Space", role: "Palette color for fields and type. Not a background." },
];

/** Deck "style DNA" colors: small, scattered marks and muted blocks. */
export const DNA_COLORS: { group: string; note: string; tokens: { token: string; name: string }[] }[] = [
  { group: "Grid nodes", note: "7 px squares on some grid intersections. Teal on about half of them. Never big fills.", tokens: [
    { token: "color/node/teal", name: "Teal" }, { token: "color/node/yellow", name: "Yellow" }, { token: "color/node/pink", name: "Pink" }, { token: "color/node/orange", name: "Orange" } ] },
  { group: "Lines", note: "Hairline grid (white 16% on dark, ink 16% on light) and the single pink orbit arc.", tokens: [
    { token: "color/grid/line", name: "Grid line" }, { token: "color/orbit", name: "Orbit" } ] },
  { group: "Highlight", note: "One highlighted word per headline: mint on dark, Neptune blue on light. Or a lime box with ink text.", tokens: [
    { token: "color/accent/highlight", name: "Highlight" }, { token: "color/accent/primary", name: "Highlight box" } ] },
  { group: "Muted blocks", note: "Stepped pixel bars, mostly muted, with one or two pops (orange, mint, lime, blue).", tokens: [
    { token: "color/block/slate", name: "Slate" }, { token: "color/block/violet", name: "Violet" }, { token: "color/block/rose", name: "Rose" } ] },
];
