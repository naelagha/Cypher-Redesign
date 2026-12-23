/**
 * Playful matcha scene for the featured Kewel card — borrowed from the tin's own
 * Instagram artwork (Mt Fuji, a rising red sun, cherry blossoms). Flat illustrated
 * shapes in Cypher's register, sitting behind the product tin on the green stage.
 * Decorative only.
 */
export function MatchaStage({ className = '' }: { className?: string }) {
  const INK = '#13463A';
  const CREAM = '#F4EBDB';
  const SUN = '#D83A2C';
  const BLOSSOM = '#F2A9BC';
  const GOLD = '#F3C13C';

  const rays = Array.from({ length: 24 }).map((_, i) => {
    const a = (i / 24) * Math.PI * 2;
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

  const Blossom = ({ x, y, s, c = BLOSSOM }: { x: number; y: number; s: number; c?: string }) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map(r => (
        <g key={r} transform={`rotate(${r})`}>
          <path d="M0 -3 C5 -11 11 -11 8 -2 C13 -4 13 3 6 3 C9 9 3 11 0 5 C-3 11 -9 9 -6 3 C-13 3 -13 -4 -8 -2 C-11 -11 -5 -11 0 -3Z" fill={c} stroke={INK} strokeWidth="0.7" />
        </g>
      ))}
      <circle cx="0" cy="0" r="2.6" fill={GOLD} />
    </g>
  );

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        {/* sun-ray halo */}
        <g opacity="0.18">{rays}</g>
        {/* rising red sun */}
        <circle cx="200" cy="232" r="70" fill={SUN} opacity="0.9" />
        <circle cx="200" cy="232" r="70" fill="none" stroke={INK} strokeWidth="1.5" opacity="0.5" />
        {/* Mt Fuji — snow-capped, sitting at the base so the tin rests in front */}
        <path d="M40 560 L200 300 L360 560Z" fill="#0A6E59" stroke={INK} strokeWidth="2" />
        <path d="M150 376 L200 300 L250 376 C228 398 172 398 150 376Z" fill={CREAM} />
        <path d="M168 372 C180 360 176 352 164 356M232 372 C220 360 224 352 236 356" stroke="#0A6E59" strokeWidth="1.4" fill="none" />
        {/* stray cloud band */}
        <path d="M70 470 C110 455 150 470 120 486 C180 480 180 500 120 500 C80 500 40 486 70 470Z" fill={CREAM} opacity="0.5" />
        {/* cherry blossoms in the corners + a couple drifting */}
        <Blossom x={58} y={70} s={2.6} />
        <Blossom x={110} y={120} s={1.6} />
        <Blossom x={344} y={96} s={2.4} />
        <Blossom x={300} y={150} s={1.5} c={GOLD} />
        <Blossom x={58} y={300} s={1.5} />
        <Blossom x={352} y={330} s={1.7} />
      </svg>
    </div>
  );
}
