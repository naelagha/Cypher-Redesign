/**
 * ProductStage — a screen-print "stage" backdrop placed behind a product image.
 * Recreates Cypher's engraved arch + radiating sun + halftone print motif
 * (the same language as the Headstart/Coffisticated/Nobility seals) so product
 * grids read as a wall of risograph posters instead of flat SaaS cards.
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
}: {
  accent: string;
  className?: string;
  tone?: 'light' | 'dark';
}) {
  const dark = tone === 'dark';
  // Radiating sun lines from the arch spring point.
  const cx = 100;
  const cy = 94;
  const rays = Array.from({ length: 13 }, (_, i) => {
    const a = (Math.PI * (i / 12)); // 0..PI, upper half
    const x = cx - Math.cos(a) * 120;
    const y = cy - Math.sin(a) * 120;
    return <line key={i} x1={cx} y1={cy} x2={x} y2={y} />;
  });

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* soft colour wash */}
      <div className="absolute inset-0" style={{ backgroundColor: accent, opacity: dark ? 0.16 : 0.09 }} />
      {/* halftone dots */}
      <div
        className="absolute inset-0"
        style={{
          opacity: dark ? 0.5 : 0.55,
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
        <g stroke="currentColor" fill="none" opacity={dark ? 0.4 : 0.22}>
          <g strokeWidth="0.6">{rays}</g>
          <path strokeWidth="1.1" d="M30 170 L30 90 A70 70 0 0 1 170 90 L170 170" />
          <path strokeWidth="0.8" d="M42 170 L42 92 A58 58 0 0 1 158 92 L158 170" />
        </g>
      </svg>
    </div>
  );
}
