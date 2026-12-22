/**
 * Engraved guarantee emblems — the roast-strip marks redrawn in Cypher's own
 * illustration voice (DESIGN.md §1: vintage engraving, not SaaS glyphs).
 * Ink outline + cream body + one brand spot colour, faint radiating rays and a
 * single struck gold sparkle — the same register as the brew illustrations and
 * the Headstart / Coffisticated / Nobility tier badges.
 */
const INK = '#15120E';
const CREAM = '#F7EFDF';
const TEAL = '#00B18F';
const GOLD = '#F3C13C';
const CHERRY = '#D83A2C';

const hair = { stroke: INK, strokeWidth: 1.9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const hatch = { stroke: INK, strokeWidth: 0.8, opacity: 0.4, fill: 'none' };

type Props = { size?: number | string; className?: string };

function Rays({ cx, cy, r1, r2, n = 8 }: { cx: number; cy: number; r1: number; r2: number; n?: number }) {
  const lines = [];
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    lines.push(
      <line key={i}
        x1={+(cx + Math.cos(a) * r1).toFixed(1)} y1={+(cy + Math.sin(a) * r1).toFixed(1)}
        x2={+(cx + Math.cos(a) * r2).toFixed(1)} y2={+(cy + Math.sin(a) * r2).toFixed(1)} />,
    );
  }
  return <g stroke={INK} strokeWidth={0.7} opacity={0.2}>{lines}</g>;
}

const Spark = () => (
  <path d="M52 9 q1 3.6 4.6 4.6 q-3.6 1 -4.6 4.6 q-1 -3.6 -4.6 -4.6 q3.6 -1 4.6 -4.6 z"
    fill={GOLD} stroke={INK} strokeWidth={1.3} strokeLinejoin="round" />
);

function Stamp({ size = 40, className, children }: Props & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} style={{ overflow: 'visible' }} aria-hidden="true">
      {children}
    </svg>
  );
}

/* Freshly roasted — a struck flame */
export const EmRoasted = (p: Props) => (
  <Stamp {...p}>
    <Rays cx={32} cy={30} r1={15} r2={26} />
    <path d="M33 10 c7 9 -5 12 -2 20 c1 2.6 3 3.4 5 3.4 c-1.4 -4 2 -7.4 2 -7.4 c2.6 3.4 4.4 6.4 4.4 11.2 a10 10 0 0 1 -20 0 c0 -9.4 9.4 -11.6 9.4 -22.6 c0 3.2 1.8 5.2 3.8 6.2 c-2.4 -4.4 -3.6 -9.6 .2 -14 z" fill={CHERRY} {...hair} />
    <path d="M32 29 c3.2 2.6 4.8 5.2 4.8 8.2 a4.8 4.8 0 0 1 -9.6 0 c0 -3 2.2 -5.2 4.8 -8.2 z" fill={GOLD} {...hair} />
    <Spark />
  </Stamp>
);

/* Ships worldwide — engraved globe */
export const EmGlobe = (p: Props) => (
  <Stamp {...p}>
    <Rays cx={32} cy={30} r1={17} r2={27} />
    <circle cx={32} cy={30} r={17} fill={TEAL} {...hair} />
    <g {...hatch}><ellipse cx={32} cy={30} rx={8} ry={17} /><ellipse cx={32} cy={30} rx={16.2} ry={6.5} /><line x1={15} y1={30} x2={49} y2={30} /></g>
    <path d="M20 23 q7 4 24 1" {...hatch} />
    <Spark />
  </Stamp>
);

/* World's 100 Best — engraved trophy */
export const EmTrophy = (p: Props) => (
  <Stamp {...p}>
    <Rays cx={31} cy={27} r1={14} r2={24} />
    <path d="M20 12 h22 v6 a11 11 0 0 1 -22 0 z" fill={GOLD} {...hair} />
    <path d="M20 13 h-5 v3 a6 6 0 0 0 6 6" fill="none" {...hair} />
    <path d="M42 13 h5 v3 a6 6 0 0 1 -6 6" fill="none" {...hair} />
    <path d="M28 29 h6 v6 h-6 z" fill={GOLD} {...hair} />
    <path d="M22 41 h18 l-2 -6 h-14 z" fill={CREAM} {...hair} />
    <g {...hatch}><line x1={25} y1={15} x2={25} y2={22} /><line x1={31} y1={15} x2={31} y2={23} /><line x1={37} y1={15} x2={37} y2={22} /></g>
    <Spark />
  </Stamp>
);

/* Ethically sourced — two coffee cherries + leaf */
export const EmSourced = (p: Props) => (
  <Stamp {...p}>
    <Rays cx={30} cy={33} r1={14} r2={24} />
    <path d="M30 14 q10 -3 16 2 q-6 8 -16 4 z" fill={TEAL} {...hair} />
    <line x1={31} y1={18} x2={43} y2={16} {...hatch} />
    <path d="M30 21 c-1 -4 -1 -6 0 -8" fill="none" {...hair} />
    <circle cx={24} cy={35} r={9} fill={CHERRY} {...hair} />
    <circle cx={37} cy={38} r={8} fill={CHERRY} {...hair} />
    <path d="M24 30 q2.4 2.2 0 4.4" {...hatch} /><path d="M37 34 q2.2 1.8 0 4" {...hatch} />
    <Spark />
  </Stamp>
);

/* Award-winning — engraved medal on a ribbon */
export const EmAward = (p: Props) => (
  <Stamp {...p}>
    <Rays cx={32} cy={28} r1={12} r2={22} />
    <path d="M24 10 l4 16 h-8 z" fill={CHERRY} {...hair} />
    <path d="M40 10 l-4 16 h8 z" fill={TEAL} {...hair} />
    <circle cx={32} cy={38} r={13} fill={GOLD} {...hair} />
    <circle cx={32} cy={38} r={8.6} fill="none" stroke={INK} strokeWidth={1} opacity={0.5} />
    <path d="M32 31 l2.1 4.2 4.6 .6 -3.3 3.2 .8 4.6 -4.2 -2.2 -4.2 2.2 .8 -4.6 -3.3 -3.2 4.6 -.6 z" fill={CREAM} {...hair} />
    <Spark />
  </Stamp>
);
