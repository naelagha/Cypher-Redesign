/**
 * ProductStage — a screen-print "stage" backdrop placed behind a product image.
 * Recreates Cypher's engraved arch + radiating sun + halftone print motif
 * (the same language as the Headstart/Coffisticated/Nobility seals) so product
 * grids read as a wall of risograph posters instead of flat SaaS cards.
 *
 * The product is framed like an engraved poster: a stronger arch, a double
 * keyline border and corner florets — all drawn in the product's own accent
 * tint (never hard ink) so the frame stays soft and the product stays the hero.
 */

const STAGE_ACCENTS = ['#00B18F', '#334FB4', '#F3C13C', '#E23A2E'];

/** Deterministic accent per product id, so each product keeps a stable colour. */
export function stageAccentFor(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return STAGE_ACCENTS[h % STAGE_ACCENTS.length];
}

export function ProductStage({
  accent,
  className = '',
  tone = 'light',
  subtle = false,
}: {
  accent: string;
  className?: string;
  tone?: 'light' | 'dark';
  /** Quieter treatment for busy, already-engraved products (coffee bags):
   *  softer wash + faint arch, no heavy keyline frame or florets. */
  subtle?: boolean;
}) {
  const dark = tone === 'dark';
  // Radiating sun lines from the arch spring point.
  const cx = 100;
  const cy = 80;
  const rays = Array.from({ length: 21 }, (_, i) => {
    const a = (Math.PI * (i / 20)); // 0..PI, upper half
    const x = cx - Math.cos(a) * 140;
    const y = cy - Math.sin(a) * 140;
    return <line key={i} x1={cx} y1={cy} x2={x} y2={y} />;
  });

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* soft colour wash */}
      <div className="absolute inset-0" style={{ backgroundColor: accent, opacity: dark ? 0.17 : subtle ? 0.06 : 0.1 }} />
      {/* halftone dots */}
      <div
        className="absolute inset-0"
        style={{
          opacity: dark ? 0.45 : subtle ? 0.32 : 0.5,
          backgroundImage: `radial-gradient(${dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.11)'} 1px, transparent 1.4px)`,
          backgroundSize: '7px 7px',
        }}
      />
      {/* engraved arch + sun rays */}
      <svg
        viewBox="0 0 200 170"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
        style={{ color: accent }}
      >
        <g stroke="currentColor" fill="none">
          <g strokeWidth="0.5" opacity={dark ? 0.26 : subtle ? 0.1 : 0.17}>{rays}</g>
          <g opacity={dark ? 0.5 : subtle ? 0.2 : 0.34}>
            <path strokeWidth="1.3" d="M26 170 L26 86 A74 74 0 0 1 174 86 L174 170" />
            {!subtle && <path strokeWidth="0.8" d="M36 170 L36 90 A64 64 0 0 1 164 90 L164 170" />}
          </g>
        </g>
      </svg>
      {/* framed-poster double keyline + florets — skipped in subtle mode so the
          already-engraved product (coffee bag) stays the hero */}
      {!subtle && (
        <>
          <div
            className="absolute inset-[9px] rounded-[2px] border"
            style={{ borderColor: accent, opacity: dark ? 0.5 : 0.4 }}
          />
          <div
            className="absolute inset-[13px] rounded-[1px] border"
            style={{ borderColor: accent, opacity: dark ? 0.38 : 0.28 }}
          />
          {[
            { side: 'left-[15px]', flip: '' },
            { side: 'right-[15px]', flip: ' -scale-x-100' },
          ].map(({ side, flip }) => (
            <svg
              key={side}
              viewBox="0 0 16 16"
              className={`absolute top-[15px] h-[13px] w-[13px]${flip} ${side}`}
              style={{ color: accent, opacity: dark ? 0.6 : 0.5 }}
            >
              <path d="M1 1 C8 1 15 6 15 14 C7 14 1 8 1 1 Z" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M1 1 C5 4 8 7 11 11" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.7" />
            </svg>
          ))}
        </>
      )}
    </div>
  );
}
