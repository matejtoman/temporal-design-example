import { MARK_PATH, WORDMARK_PATHS, FULL_VIEWBOX, MARK_VIEWBOX, type LogoType } from "@/data/logo";

/** Official Temporal logo, colored with CSS variables (tokens). */
export function Logo({
  type = "full",
  mark = "var(--color-text-primary)",
  word = "var(--color-text-primary)",
  height = 28,
  title = "Temporal",
  className,
}: { type?: LogoType; mark?: string; word?: string; height?: number; title?: string; className?: string }) {
  const vb = type === "full" ? FULL_VIEWBOX : MARK_VIEWBOX;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${vb.w} ${vb.h}`}
      height={height}
      width={(height * vb.w) / vb.h}
      role="img"
      aria-label={title}
    >
      <path d={MARK_PATH} fill={mark} />
      {type === "full" && WORDMARK_PATHS.map((d, i) => <path key={i} d={d} fill={word} />)}
    </svg>
  );
}
