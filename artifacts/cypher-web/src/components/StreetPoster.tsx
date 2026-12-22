/**
 * Street / urban "cypher" register — place-neutral.
 *
 * Captured from @by_cypher's event fly-posters (e.g. the shutter-taped PUBLIC
 * CUPPING poster): liquid-blob / pill-connector colour fields in the pop palette,
 * bold type nested in the negative space, and the poster physically "taped up"
 * on a shutter/graffiti wall. These primitives let any section become one loud,
 * deliberate street moment without tying to a country.
 */

const POP = {
  teal: '#17A77E',
  tealDark: '#0E7D5E',
  gold: '#F3C13C',
  orange: '#F07A1E',
  cobalt: '#2B4C9B',
  magenta: '#D94C9A',
  ink: '#141210',
  cream: '#F4EBDB',
};

/** Liquid-blob / pill-connector field — the roastery's event-poster backdrop.
 *  Rounded, interconnected "lava pill" strokes + dots in the pop palette. */
export function CyBlobField({
  className,
  style,
  base = POP.teal,
}: { className?: string; style?: React.CSSProperties; base?: string }) {
  const P = { fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <rect width="400" height="300" fill={base} />
      {/* meandering pill-connectors */}
      <path d="M20 70 Q110 30 150 90 T300 70" stroke={POP.ink} strokeWidth="46" {...P} />
      <path d="M40 150 Q130 120 200 165 T380 140" stroke={POP.orange} strokeWidth="42" {...P} />
      <path d="M10 210 Q120 180 210 225 T360 215" stroke={POP.gold} strokeWidth="48" {...P} />
      <path d="M60 255 Q150 285 250 255 T390 265" stroke={POP.ink} strokeWidth="38" {...P} />
      {/* dots */}
      <circle cx="300" cy="120" r="34" fill={POP.cobalt} />
      <circle cx="150" cy="55" r="18" fill={POP.magenta} />
      <circle cx="355" cy="200" r="20" fill={POP.magenta} />
      <circle cx="95" cy="110" r="13" fill={POP.cream} />
      <circle cx="250" cy="235" r="16" fill={POP.magenta} />
    </svg>
  );
}

/** A torn strip of masking tape — the "taped-up fly-poster" cue. */
export function TapeStrip({
  className,
  style,
  w = 86,
  rotate = 0,
}: { className?: string; style?: React.CSSProperties; w?: number; rotate?: number }) {
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{
        display: 'block',
        width: w,
        height: w * 0.32,
        transform: `rotate(${rotate}deg)`,
        background: 'rgba(244,235,219,0.72)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
        clipPath:
          'polygon(3% 12%, 97% 4%, 100% 86%, 1% 94%, 2% 50%)',
        mixBlendMode: 'screen',
        ...style,
      }}
    />
  );
}

/** Faint graffiti-tag wall layer — big outline Cypher tags as street texture. */
export function GraffitiWall({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className} style={{ overflow: 'hidden' }}>
      {/* shutter ribs */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(180deg, rgba(0,0,0,0.26) 0 2px, rgba(255,255,255,0.03) 2px 11px)',
        }}
      />
      {/* outline tags */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          fontFamily: "'Archivo Black', sans-serif",
          fontSize: 'clamp(90px, 22vw, 280px)',
          lineHeight: 0.8,
          letterSpacing: '-0.03em',
          color: 'transparent',
          WebkitTextStroke: '2px rgba(244,235,219,0.10)',
          transform: 'rotate(-6deg)',
          whiteSpace: 'nowrap',
        }}
      >
        CYPHER
      </div>
    </div>
  );
}
