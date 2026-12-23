/**
 * NabtihStage — the Nabtih counterpart to ProductStage.
 *
 * Nabtih is Cypher's Palestinian-heritage sister brand, and it carries its own
 * strong artwork language (olive groves, tatreez embroidery, the pointed arches
 * of the line-pattern banner, Hebron ceramic colours). Reusing Cypher's coffee
 * "sun-ray arch" behind Nabtih products made the pantry read as coffee. This
 * backdrop keeps the same screen-print *grammar* as ProductStage — soft wash,
 * halftone, arch, keyline, corner motif — but swaps every motif for Nabtih's:
 *   · a pointed heritage arch instead of the radiating coffee sun
 *   · a cross-stitch (tatreez) dashed keyline instead of the plain double rule
 *   · olive sprigs in the corners instead of coffee florets
 * so the two product systems read as siblings, not clones.
 */

// Hebron-ceramic / olive-grove palette: olive, navy, gold, terracotta, glaze-teal.
const NABTIH_ACCENTS = ['#7A9A4E', '#15324E', '#C58A2E', '#B4472E', '#2E6E6B'];

/** Deterministic accent per product id, so each product keeps a stable colour. */
export function nabtihStageAccentFor(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return NABTIH_ACCENTS[h % NABTIH_ACCENTS.length];
}

/** A small engraved olive sprig — a curved stem, two leaves and one olive. */
function OliveCorner({ side, color }: { side: string; color: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`absolute top-[13px] h-[16px] w-[16px] ${side}`}
      style={{ color, opacity: 0.55 }}
      aria-hidden="true"
    >
      <g stroke="currentColor" fill="none" strokeWidth="1" strokeLinecap="round">
        <path d="M2 2 C8 4 13 9 16 17" />
        {/* leaves */}
        <path d="M6 5 C9 3 12 4 13 7 C10 8 7 7 6 5 Z" fill="currentColor" fillOpacity="0.18" />
        <path d="M10 10 C13 9 16 10 16 13 C13 14 11 12 10 10 Z" fill="currentColor" fillOpacity="0.18" />
      </g>
      {/* olive */}
      <ellipse cx="16" cy="16.5" rx="2.1" ry="2.6" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}

export function NabtihStage({
  accent,
  className = '',
  subtle = false,
}: {
  accent: string;
  className?: string;
  /** Quieter treatment for busy products: softer wash, faint arch, no keyline/sprigs. */
  subtle?: boolean;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* soft colour wash */}
      <div className="absolute inset-0" style={{ backgroundColor: accent, opacity: subtle ? 0.06 : 0.1 }} />
      {/* halftone print dots */}
      <div
        className="absolute inset-0"
        style={{
          opacity: subtle ? 0.3 : 0.46,
          backgroundImage: `radial-gradient(rgba(0,0,0,0.1) 1px, transparent 1.4px)`,
          backgroundSize: '7px 7px',
        }}
      />
      {/* pointed heritage arch (echoes the Nabtih banner niches) */}
      <svg
        viewBox="0 0 200 170"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
        style={{ color: accent }}
      >
        <g stroke="currentColor" fill="none">
          <g opacity={subtle ? 0.2 : 0.34}>
            <path strokeWidth="1.3" d="M28 170 L28 80 Q40 30 100 18 Q160 30 172 80 L172 170" />
            {!subtle && <path strokeWidth="0.8" d="M38 170 L38 86 Q48 42 100 32 Q152 42 162 86 L162 170" />}
          </g>
          {/* keystone diamond at the apex — a quiet tatreez motif */}
          {!subtle && (
            <path strokeWidth="0.8" opacity="0.4" d="M100 20 L106 30 L100 40 L94 30 Z" />
          )}
        </g>
      </svg>
      {/* tatreez cross-stitch keyline + olive-sprig corners */}
      {!subtle && (
        <>
          <div
            className="absolute inset-[9px] rounded-[2px] border border-dashed"
            style={{ borderColor: accent, opacity: 0.42 }}
          />
          <div
            className="absolute inset-[13px] rounded-[1px] border"
            style={{ borderColor: accent, opacity: 0.24 }}
          />
          <OliveCorner side="left-[15px]" color={accent} />
          <OliveCorner side="right-[15px] -scale-x-100" color={accent} />
        </>
      )}
    </div>
  );
}
