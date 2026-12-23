interface MatchaStageProps {
  className?: string;
  /** lighter scene for the smaller grid cards */
  compact?: boolean;
  /** rising-sun colour */
  sun?: string;
  /** Mt-Fuji body colour */
  mountain?: string;
  /** blossom colour */
  blossom?: string;
}

/**
 * Playful matcha scene, borrowed from the Kewel tin's own Instagram artwork
 * (Mt Fuji, a rising sun, cherry blossoms). Flat illustrated shapes in Cypher's
 * register, sitting behind the product tin on a green stage. The colours are
 * parameterised so each tea card can carry a slightly different scene while the
 * section stays cohesively matcha-green. Decorative only.
 */
export function MatchaStage({
  className = '',
  compact = false,
  sun = '#D83A2C',
  mountain = '#0A6E59',
  blossom = '#F2A9BC',
}: MatchaStageProps) {
  const INK = '#13463A';
  const CREAM = '#F4EBDB';
  const GOLD = '#F3C13C';

  const rayCount = compact ? 16 : 24;
  const rays = Array.from({ length: rayCount }).map((_, i) => {
    const a = (i / rayCount) * Math.PI * 2;
    return (
      <line
        key={i}
        x1={200}
        y1={300}
        x2={200 + Math.cos(a) * 520}
        y2={300 + Math.sin(a) * 520}
        stroke={GOLD}
        strokeWidth="1"
      />
    );
  });

  const Blossom = ({ x, y, s, c = blossom }: { x: number; y: number; s: number; c?: string }) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map(r => (
        <g key={r} transform={`rotate(${r})`}>
          <path
            d="M0 -3 C5 -11 11 -11 8 -2 C13 -4 13 3 6 3 C9 9 3 11 0 5 C-3 11 -9 9 -6 3 C-13 3 -13 -4 -8 -2 C-11 -11 -5 -11 0 -3Z"
            fill={c}
            stroke={INK}
            strokeWidth="0.7"
          />
        </g>
      ))}
      <circle cx="0" cy="0" r="2.6" fill={GOLD} />
    </g>
  );

  const sunR = compact ? 56 : 70;
  const sunY = compact ? 214 : 232;

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        {/* sun-ray halo */}
        <g opacity={compact ? 0.13 : 0.18}>{rays}</g>
        {/* rising sun */}
        <circle cx="200" cy={sunY} r={sunR} fill={sun} opacity="0.9" />
        <circle cx="200" cy={sunY} r={sunR} fill="none" stroke={INK} strokeWidth="1.5" opacity="0.5" />
        {/* Mt Fuji — snow-capped, sitting at the base so the tin rests in front */}
        <path d="M40 560 L200 300 L360 560Z" fill={mountain} stroke={INK} strokeWidth="2" />
        <path d="M150 376 L200 300 L250 376 C228 398 172 398 150 376Z" fill={CREAM} />
        <path d="M168 372 C180 360 176 352 164 356M232 372 C220 360 224 352 236 356" stroke={mountain} strokeWidth="1.4" fill="none" />
        {/* stray cloud band (full scene only) */}
        {!compact && (
          <path d="M70 470 C110 455 150 470 120 486 C180 480 180 500 120 500 C80 500 40 486 70 470Z" fill={CREAM} opacity="0.5" />
        )}
        {/* cherry blossoms */}
        <Blossom x={58} y={70} s={compact ? 2.1 : 2.6} />
        <Blossom x={344} y={96} s={compact ? 2.0 : 2.4} />
        <Blossom x={300} y={150} s={1.5} c={GOLD} />
        {!compact && (
          <>
            <Blossom x={110} y={120} s={1.6} />
            <Blossom x={58} y={300} s={1.5} />
            <Blossom x={352} y={330} s={1.7} />
          </>
        )}
      </svg>
    </div>
  );
}
