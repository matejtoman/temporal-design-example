import sizes from "@/data/figma-images.json";
import { asset } from "./asset";

// Figma screenshots ship as a 1x file (`name.webp`) and a 2x file (`name@2x.webp`) for retina screens.
// `src/data/figma-images.json` holds the 1x size, written by `scripts/figma-images.mjs`.
const SIZES: Record<string, number[]> = sizes;

export function figmaImage(src: string) {
  const two = src.replace(/\.webp$/, "@2x.webp");
  const size = SIZES[src];
  return {
    src: asset(src),
    srcSet: `${asset(src)} 1x, ${asset(two)} 2x`,
    full: asset(two),
    width: size?.[0],
    height: size?.[1],
  };
}
