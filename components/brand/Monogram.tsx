/**
 * NERO NOREN — the house monogram.
 *
 * A custom interlocked NN letterform: two high-contrast serif Ns share the
 * central stem. The silhouette is deliberately quiet and typographic rather
 * than a generic technology symbol. It works in ink, ivory, signage and foil.
 */
const STEM = 11;
const CAP = 140;
const BODY = 100;
const SERIF_OUT = 9;
const SERIF_DEEP = 5;

function nPath(x: number, y: number): string {
  const p = (px: number, py: number) => `${(px + x).toFixed(1)},${(py + y).toFixed(1)}`;
  return [
    `M${p(0, 0)}L${p(25, 0)}L${p(89, 119.4)}L${p(89, 0)}L${p(BODY, 0)}L${p(BODY, CAP)}L${p(70, CAP)}L${p(STEM, 30)}L${p(STEM, CAP)}L${p(0, CAP)}Z`,
    `M${p(-SERIF_OUT, 0)}h${STEM + SERIF_OUT * 2}v${SERIF_DEEP}h-${STEM + SERIF_OUT * 2}Z`,
    `M${p(-SERIF_OUT, CAP - SERIF_DEEP)}h${STEM + SERIF_OUT * 2}v${SERIF_DEEP}h-${STEM + SERIF_OUT * 2}Z`,
    `M${p(BODY - STEM - SERIF_OUT, 0)}h${STEM + SERIF_OUT * 2}v${SERIF_DEEP}h-${STEM + SERIF_OUT * 2}Z`,
    `M${p(BODY - STEM - SERIF_OUT, CAP - SERIF_DEEP)}h${STEM + SERIF_OUT * 2}v${SERIF_DEEP}h-${STEM + SERIF_OUT * 2}Z`,
  ].join("");
}
const MARK = `${nPath(0, 24)} ${nPath(89, 0)}`;
export const MARK_PATH = MARK;
export const MARK_VIEWBOX = "-12 -6 222 176";
export const MARK_RATIO = 222 / 176;

export function Monogram({ size = 28, className, title }: { size?: number; className?: string; title?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} width={(size * 222) / 176} height={size} className={className}
      role={title ? "img" : "presentation"} aria-label={title} aria-hidden={title ? undefined : true}
      fill="currentColor" fillRule="nonzero">
      {title ? <title>{title}</title> : null}
      <path d={MARK} />
    </svg>
  );
}

export function Wordmark({ size = "1rem", className }: { size?: string; className?: string }) {
  return (
    <span className={className} style={{
      fontFamily: "var(--serif)", fontSize: size, fontWeight: 400,
      letterSpacing: "0.24em", textIndent: "0.24em", lineHeight: 1,
      whiteSpace: "nowrap", fontVariantLigatures: "common-ligatures",
    }}>NERO NOREN</span>
  );
}

export function Lockup({ size = 44, tagline = false, className }: { size?: number; tagline?: boolean; className?: string }) {
  return (
    <span className={className} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: size * 0.26 }}>
      <Monogram size={size} title="Nero Noren" />
      <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.17 }}>
        <Wordmark size={`${size * 0.37}px`} />
        <span className="label" style={{ fontSize: `${Math.max(8, size * 0.17)}px`, letterSpacing: "0.34em", textIndent: "0.34em", opacity: 0.62 }}>
          {tagline ? "Timeless style builds character" : "Men & Boys"}
        </span>
      </span>
    </span>
  );
}
