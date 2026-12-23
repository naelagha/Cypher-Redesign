interface PlayfulBlobsProps {
  /** colour mood — matcha leans green + blossom, warm leans gold/cherry, cool leans teal/aubergine */
  variant?: 'matcha' | 'warm' | 'cool';
  className?: string;
  /** overall strength of the decorative layer (0–1) */
  opacity?: number;
  /** show a stylised Mt-Fuji + blossom motif (matcha/Japanese tea) */
  fuji?: boolean;
}

/**
 * Cypher's playful illustrated register, borrowed from the roastery's Instagram
 * posters (the Drop board, "Public Cupping", the Cup-of-Excellence art): flat
 * organic colour blobs with struck 4-point sparkles and little florets. Meant as
 * a soft background layer behind content sections that would otherwise carry no
 * artwork — never loud enough to fight product photos or text.
 */
const PALETTES: Record<string, [string, string, string, string]> = {
  matcha: ['#0A8A6F', '#00B18F', '#F3C13C', '#D83A2C'],
  warm: ['#F3C13C', '#D83A2C', '#E0892C', '#0A8A6F'],
  cool: ['#0A8A6F', '#3B2140', '#F3C13C', '#D83A2C'],
};

function Floret({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map(r => (
        <ellipse key={r} cx="0" cy="-9" rx="5.2" ry="8.5" fill={color} transform={`rotate(${r})`} />
      ))}
      <circle cx="0" cy="0" r="3.4" fill="#F7EFDF" />
    </g>
  );
}

function Spark({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <path
      d="M0 -14 C1.5 -5 5 -1.5 14 0 C5 1.5 1.5 5 0 14 C-1.5 5 -5 1.5 -14 0 C-5 -1.5 -1.5 -5 0 -14Z"
      transform={`translate(${x} ${y}) scale(${s})`}
      fill={color}
    />
  );
}

export function PlayfulBlobs({
  variant = 'matcha',
  className = '',
  opacity = 0.16,
  fuji = false,
}: PlayfulBlobsProps) {
  const [a, b, c, d] = PALETTES[variant];
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
      style={{ opacity }}
    >
      <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        {/* flat organic blobs anchored to the corners, clear of the centre */}
        <path d="M-60 40 C110 -40 270 30 240 150 C214 258 70 262 -30 206 C-110 160 -130 96 -60 40Z" fill={a} />
        <path d="M1260 560 C1080 650 930 560 972 440 C1008 338 1180 330 1260 398Z" fill={b} />
        <path d="M1150 30 C1250 0 1290 110 1232 168 C1168 232 1050 160 1066 92 C1074 54 1104 44 1150 30Z" fill={c} />
        <path d="M70 560 C150 520 250 560 236 628 L40 650 C-20 610 10 586 70 560Z" fill={c} />

        {fuji && (
          /* stylised Mt-Fuji with a snow cap + a rising red sun — the Kewel matcha register */
          <g>
            <circle cx="300" cy="150" r="52" fill={d} />
            <path d="M120 400 L300 150 L480 400Z" fill={a} />
            <path d="M255 212 L300 150 L345 212 C325 230 275 230 255 212Z" fill="#F7EFDF" />
          </g>
        )}

        <Floret x={980} y={120} s={2.4} color={d} />
        <Floret x={150} y={430} s={1.9} color={c} />
        <Floret x={760} y={500} s={2.1} color={a} />
        <Spark x={1080} y={300} s={1.5} color={c} />
        <Spark x={420} y={90} s={1.2} color={d} />
      </svg>
    </div>
  );
}
