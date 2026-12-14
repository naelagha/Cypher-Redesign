/**
 * BrandArtwork — large-format engraved artwork lifted from Cypher's bag-label
 * vocabulary, for use as page/section chrome (hero backdrops, dark bands, empty
 * states) rather than product imagery. All pieces are inline SVG so they scale,
 * theme for light/dark, and stay crisp. See cypher-art-direction-review.md.
 *
 * - CipherWatermark: the شيفرة (cipher) wordmark tiled as a low-opacity engraved
 *   watermark — the brand's own name as connective texture.
 * - SunRayBurst: radiating engraved rays from a point, the label sunburst motif.
 */

/** Tiled outline of the Arabic wordmark شيفرة as a faint engraved watermark. */
export function CipherWatermark({
  className = '',
  color = 'currentColor',
  opacity = 0.06,
  size = 150,
}: {
  className?: string;
  color?: string;
  opacity?: number;
  /** tile size in px — larger = bigger glyphs, fewer repeats */
  size?: number;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <svg className="absolute inset-0 h-full w-full" style={{ color, opacity }}>
        <defs>
          <pattern id="cy-cipher" width={size} height={size * 0.62} patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
            <text
              x="0"
              y={size * 0.44}
              fontFamily="Cairo, sans-serif"
              fontWeight="700"
              fontSize={size * 0.5}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              شيفرة
            </text>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cy-cipher)" />
      </svg>
    </div>
  );
}

/** Radiating engraved sun-rays from an anchor point — the bag-label sunburst. */
export function SunRayBurst({
  className = '',
  color = 'currentColor',
  opacity = 0.22,
  rays = 24,
  /** anchor as fraction of the box: [x, y] */
  anchor = [0.5, 1] as [number, number],
}: {
  className?: string;
  color?: string;
  opacity?: number;
  rays?: number;
  anchor?: [number, number];
}) {
  const cx = anchor[0] * 200;
  const cy = anchor[1] * 200;
  const lines = Array.from({ length: rays + 1 }, (_, i) => {
    const a = Math.PI * (i / rays); // upper half sweep
    const x = cx - Math.cos(a) * 320;
    const y = cy - Math.sin(a) * 320;
    return <line key={i} x1={cx} y1={cy} x2={x} y2={y} />;
  });
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" style={{ color }}>
        <g stroke="currentColor" fill="none" strokeWidth="0.4" opacity={opacity}>
          {lines}
        </g>
      </svg>
    </div>
  );
}
