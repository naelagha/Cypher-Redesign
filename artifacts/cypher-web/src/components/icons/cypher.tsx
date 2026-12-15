/**
 * Cypher bespoke icon system.
 *
 * Two registers, both authored in Cypher's signature voice (chunky, rounded,
 * bold) and drawn from the roastery's own Instagram motif kit:
 *
 *  1. GLYPHS  — single-colour `currentColor` fills, legible monochrome down to
 *     16px. Drop-in replacements for the lucide glyphs used on trust strips,
 *     feature rows and inline ticks. Accept `size` + `className` (and harmlessly
 *     swallow any leftover lucide props like `strokeWidth`).
 *
 *  2. BREW    — colour-blocked illustrations (cream / teal / cherry / gold /
 *     brown on an ink outline, hard struck-stamp offset, single gold sparkle).
 *     Used large (40px+) in the brew-method showcase.
 */
import type { SVGProps } from 'react';

/* ------------------------------------------------------------------ */
/*  GLYPHS                                                            */
/* ------------------------------------------------------------------ */

type GlyphProps = {
  size?: number | string;
  className?: string;
  strokeWidth?: number; // accepted for lucide drop-in compatibility; ignored
} & Omit<SVGProps<SVGSVGElement>, 'ref'>;

function makeGlyph(path: string, displayName: string) {
  const Glyph = ({ size = 24, className, strokeWidth: _sw, ...rest }: GlyphProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <path d={path} />
    </svg>
  );
  Glyph.displayName = displayName;
  return Glyph;
}

export const CyFlame = makeGlyph(
  'M13 1.5c1 4.2-3.4 5.3-3.4 9.1 0 1.1.6 2 1.6 2.4-.3-2.2 1.3-3.5 1.3-3.5.6 1.1 1.3 2.3 1.3 4.3a4.8 4.8 0 1 1-9.6 0c0-4.4 4.3-6 4.3-10 0 1.7.9 2.7 1.9 3.1C10.5 6.5 9.2 4.4 13 1.5z',
  'CyFlame',
);
export const CyGlobe = makeGlyph(
  'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 7h-3.2a14 14 0 0 0-1.4-4.3A8 8 0 0 1 18.9 9zM12 4.3C12.9 5.6 13.6 7.2 13.9 9h-3.8c.3-1.8 1-3.4 1.9-4.7zM4.3 13a8 8 0 0 1 0-2h3.4a16 16 0 0 0 0 2zm.8 2h3.2a14 14 0 0 0 1.4 4.3A8 8 0 0 1 5.1 15zM7.7 9H4.3a8 8 0 0 1 4.8-4.3A14 14 0 0 0 7.7 9zm4.3 10.7c-.9-1.3-1.6-2.9-1.9-4.7h3.8c-.3 1.8-1 3.4-1.9 4.7zM10 13a14 14 0 0 1 0-2h4a14 14 0 0 1 0 2zm4.9 6.3a14 14 0 0 0 1.4-4.3h3.2a8 8 0 0 1-4.6 4.3zM16.3 13a16 16 0 0 0 0-2h3.4a8 8 0 0 1 0 2z',
  'CyGlobe',
);
export const CyTrophy = makeGlyph(
  'M18 4V2H6v2H2v3a5 5 0 0 0 4.6 5 6 6 0 0 0 4.4 3v2H8a2 2 0 0 0-2 2v1h12v-1a2 2 0 0 0-2-2h-3v-2a6 6 0 0 0 4.4-3A5 5 0 0 0 22 7V4zM4 7V6h2v4a3 3 0 0 1-2-3zm16 0a3 3 0 0 1-2 3V6h2z',
  'CyTrophy',
);
export const CySprout = makeGlyph(
  'M12 10C12 6 9 3 3 3c0 5 2.5 8 7 8v2.2A6 6 0 0 0 5 11c0 1 0 6 7 6s7-5 7-6a6 6 0 0 0-5 2.2V11c4.5 0 7-3 7-8-6 0-9 3-9 7z',
  'CySprout',
);
export const CyMedal = makeGlyph(
  'M8 2 6 7l3 1.2L12 3zm8 0-4 1 3 5.2L18 7zm-4 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 3.3 1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3z',
  'CyMedal',
);
export const CyShield = makeGlyph(
  'M12 2 4 5v6c0 5 3.4 8.5 8 11 4.6-2.5 8-6 8-11V5zm-1 13-3.5-3.5 1.4-1.4L11 12.2l4.1-4.1 1.4 1.4z',
  'CyShield',
);
export const CyBox = makeGlyph(
  'M12 2 3 6.5v11L12 22l9-4.5v-11zm0 2.3 5.7 2.8L12 10 6.3 7.1zM5 9l6 3v7l-6-3zm8 10v-7l6-3v7z',
  'CyBox',
);
export const CyLoop = makeGlyph(
  'M12 4V1L8 5l4 4V6a6 6 0 0 1 6 6h2a8 8 0 0 0-8-8zm0 14v3l4-4-4-4v3a6 6 0 0 1-6-6H4a8 8 0 0 0 8 8z',
  'CyLoop',
);
export const CyWrench = makeGlyph(
  'M21 6.5a5.5 5.5 0 0 1-7.1 5.3L6.9 18.8a2 2 0 0 1-2.8-2.8l7-7A5.5 5.5 0 0 1 17.8 1.6l-3 3 .8 2.8 2.8.8 3-3A5.5 5.5 0 0 1 21 6.5z',
  'CyWrench',
);
export const CyCup = makeGlyph(
  'M4 4h13v4h2a3 3 0 0 1 0 6h-2.2A6 6 0 0 1 5 13zM17 10v2h1.5a1 1 0 0 0 0-2zM3 19h16v2H3z',
  'CyCup',
);
export const CyStar = makeGlyph(
  'm12 2 2.9 6.1 6.6.8-4.9 4.5 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 8.9l6.6-.8z',
  'CyStar',
);
export const CyCheck = makeGlyph(
  'M9.5 17.5 3.5 11.5l1.8-1.8 4.2 4.2 9-9L20.3 6z',
  'CyCheck',
);

/* ------------------------------------------------------------------ */
/*  BREW ILLUSTRATIONS                                                */
/* ------------------------------------------------------------------ */

type BrewProps = { size?: number | string; className?: string };

const INK = '#15120E';
const CREAM = '#F7EFDF';
const CREAM2 = '#E7D7BA';
const TEAL = '#00B18F';
const GOLD = '#F5B400';
const CHERRY = '#D83A2C';
const BROWN = '#784627';
const BROWN2 = '#4A2A13';
const ICE = '#AFC6F2';

const shadow = { filter: `drop-shadow(1.7px 1.9px 0 ${INK})` } as const;
const stk = { stroke: INK, strokeWidth: 3.4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const out = { fill: 'none', stroke: INK, strokeWidth: 3.4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const spark = { fill: GOLD, stroke: INK, strokeWidth: 2, strokeLinejoin: 'round' } as const;

function BrewSvg({ size = 48, className, children }: BrewProps & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} style={{ overflow: 'visible' }} aria-hidden="true">
      {children}
    </svg>
  );
}

export const CyPortafilter = (p: BrewProps) => (
  <BrewSvg {...p}>
    <g style={shadow}>
      <rect x="33" y="19" width="23" height="7.5" rx="3.75" fill={TEAL} {...stk} />
      <path d="M5 16 h29 a3.5 3.5 0 0 1 3.5 3.5 v1.5 a10 10 0 0 1 -10 10 h-16 a10 10 0 0 1 -10 -10 v-1.5 a3.5 3.5 0 0 1 3.5 -3.5 z" fill={CREAM} {...stk} />
      <path d="M8.5 20 h22 v1 a7.5 7.5 0 0 1 -7.5 7.5 h-7 a7.5 7.5 0 0 1 -7.5 -7.5 z" fill={CHERRY} />
      <ellipse cx="19.5" cy="20" rx="11" ry="2.4" fill={INK} />
      <path d="M15 31 l1.5 7" {...out} />
      <path d="M16 38.5 q4 .5 4 5 q0 3.6 -4 3.6 q-4 0 -4 -3.6 q0 -4.5 4 -5 z" fill={GOLD} {...stk} />
    </g>
    <path d="M50 7 q1 4.5 5.5 5.5 q-4.5 1 -5.5 5.5 q-1 -4.5 -5.5 -5.5 q4.5 -1 5.5 -5.5 z" {...spark} />
  </BrewSvg>
);
export const CyPourover = (p: BrewProps) => (
  <BrewSvg {...p}>
    <g style={shadow}>
      <path d="M14 7 h24 l-8 16 a1 1 0 0 0 0 .5 l5 9 a8 8 0 0 1 1 4 v10 a4 4 0 0 1 -4 4 h-14 a4 4 0 0 1 -4 -4 v-10 a8 8 0 0 1 1 -4 l5 -9 a1 1 0 0 0 0 -.5 z" fill={CREAM} {...stk} />
      <path d="M15 8 h22 l-6.5 13 h-9 z" fill={CREAM2} {...stk} />
      <path d="M21 8 l1.5 13 M26 8 v13 M31 8 l-1.5 13" {...out} strokeWidth={2.2} />
      <path d="M20 30 h12 l1.5 4 h-15 z" fill={TEAL} {...stk} />
      <path d="M18 40 h16 v5 a4 4 0 0 1 -4 4 h-8 a4 4 0 0 1 -4 -4 z" fill={BROWN2} />
      <rect x="18" y="37" width="16" height="4" fill={BROWN} />
    </g>
    <path d="M49 10 q1 4.5 5.5 5.5 q-4.5 1 -5.5 5.5 q-1 -4.5 -5.5 -5.5 q4.5 -1 5.5 -5.5 z" {...spark} />
  </BrewSvg>
);
export const CyFrenchPress = (p: BrewProps) => (
  <BrewSvg {...p}>
    <g style={shadow}>
      <path d="M36 21 h8 a7 7 0 0 1 7 7 v4 a7 7 0 0 1 -7 7 h-8 z" fill={CREAM} {...stk} />
      <circle cx="41" cy="30" r="4.5" fill={CHERRY} />
      <rect x="12" y="13" width="24" height="37" rx="5" fill={CREAM} {...stk} />
      <path d="M14 31 h20 v13 a4 4 0 0 1 -4 4 h-12 a4 4 0 0 1 -4 -4 z" fill={BROWN2} />
      <rect x="14" y="27" width="20" height="4.5" fill={BROWN} />
      <rect x="14.5" y="24" width="19" height="4" rx="1.5" fill={INK} />
      <path d="M24 24 v-11" {...out} />
      <rect x="19.5" y="4" width="9" height="10" rx="3" fill={TEAL} {...stk} />
    </g>
    <path d="M50 8 q1 4.5 5.5 5.5 q-4.5 1 -5.5 5.5 q-1 -4.5 -5.5 -5.5 q4.5 -1 5.5 -5.5 z" {...spark} />
  </BrewSvg>
);
export const CyAeropress = (p: BrewProps) => (
  <BrewSvg {...p}>
    <g style={shadow}>
      <rect x="16" y="5" width="22" height="6" rx="2" fill={TEAL} {...stk} />
      <rect x="17" y="10" width="20" height="27" rx="3" fill={CREAM} {...stk} />
      <circle cx="21.5" cy="16" r="1.4" fill={INK} />
      <circle cx="21.5" cy="21" r="1.4" fill={INK} />
      <circle cx="21.5" cy="26" r="1.4" fill={INK} />
      <circle cx="21.5" cy="31" r="1.4" fill={INK} />
      <path d="M14 37 h26 l-3.5 7 h-19 z" fill={CREAM2} {...stk} />
      <path d="M18 44 h18 v5 a4 4 0 0 1 -4 4 h-10 a4 4 0 0 1 -4 -4 z" fill={CREAM} {...stk} />
      <path d="M18 47 h18 v2 a4 4 0 0 1 -4 4 h-10 a4 4 0 0 1 -4 -4 z" fill={BROWN} />
    </g>
    <path d="M48 12 q1 4.5 5.5 5.5 q-4.5 1 -5.5 5.5 q-1 -4.5 -5.5 -5.5 q4.5 -1 5.5 -5.5 z" {...spark} />
  </BrewSvg>
);
export const CyMoka = (p: BrewProps) => (
  <BrewSvg {...p}>
    <g style={shadow}>
      <path d="M13 29 h22 l-2.5 21 a3 3 0 0 1 -3 2.7 h-8 a3 3 0 0 1 -3 -2.7 z" fill={CREAM} {...stk} />
      <path d="M14.5 19 h19 l1 10 h-21 z" fill={TEAL} {...stk} />
      <path d="M16 7 h15 l2.5 10 a1.5 1.5 0 0 1 -1.5 2 h-17 a1.5 1.5 0 0 1 -1.5 -2 z" fill={CREAM} {...stk} />
      <circle cx="23.5" cy="5" r="3" fill={CHERRY} {...stk} />
      <path d="M34 22 q9 0 9 8 q0 8 -9 8" {...out} strokeWidth={5} />
      <path d="M34 22 q9 0 9 8 q0 8 -9 8" fill="none" stroke={TEAL} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx="23.5" cy="44" r="1.8" fill={INK} />
    </g>
    <path d="M48 9 q1 4.5 5.5 5.5 q-4.5 1 -5.5 5.5 q-1 -4.5 -5.5 -5.5 q4.5 -1 5.5 -5.5 z" {...spark} />
  </BrewSvg>
);
export const CyColdBrew = (p: BrewProps) => (
  <BrewSvg {...p}>
    <g style={shadow}>
      <rect x="11" y="7" width="4.5" height="44" rx="2" fill={TEAL} {...stk} />
      <rect x="30.5" y="7" width="4.5" height="44" rx="2" fill={TEAL} {...stk} />
      <rect x="7" y="5" width="32" height="5" rx="2.5" fill={CREAM} {...stk} />
      <rect x="9" y="47" width="28" height="5" rx="2.5" fill={CREAM} {...stk} />
      <rect x="17.5" y="11" width="11" height="15" rx="3" fill={CREAM} {...stk} />
      <rect x="19.5" y="14" width="3.6" height="3.6" rx="1" fill={ICE} />
      <rect x="23.5" y="17.5" width="3.6" height="3.6" rx="1" fill={ICE} />
      <path d="M23 26 v4.5" {...out} strokeWidth={2.4} />
      <circle cx="23" cy="32.5" r="1.7" fill={GOLD} />
      <path d="M16.5 33 h12 v9 a4 4 0 0 1 -4 4 h-4 a4 4 0 0 1 -4 -4 z" fill={CREAM} {...stk} />
      <path d="M16.5 40 h12 v2 a4 4 0 0 1 -4 4 h-4 a4 4 0 0 1 -4 -4 z" fill={BROWN2} />
      <rect x="16.5" y="37" width="12" height="3.5" fill={BROWN} />
    </g>
    <path d="M47 9 q1 4.5 5.5 5.5 q-4.5 1 -5.5 5.5 q-1 -4.5 -5.5 -5.5 q4.5 -1 5.5 -5.5 z" {...spark} />
  </BrewSvg>
);

/* ------------------------------------------------------------------ */
/*  ROAST BEAN  — a single engraved coffee bean used to build the      */
/*  roast-depth register on product cards. `filled` strikes it solid   */
/*  in the roast colour; empty beans are a hairline outline.           */
/* ------------------------------------------------------------------ */

type BeanProps = {
  size?: number | string;
  className?: string;
  filled?: boolean;
  color?: string;        // roast colour when filled
};

/** One coffee bean — ellipse body + centre crease, tilted like a struck mark. */
export const CyBean = ({ size = 11, className, filled = false, color = '#7A4A24' }: BeanProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <g transform="rotate(-24 12 12)">
      <ellipse
        cx="12"
        cy="12"
        rx="6.4"
        ry="9.2"
        fill={filled ? color : '#F4EBDB'}
        stroke={filled ? '#15120E' : color}
        strokeWidth={filled ? 1.4 : 1.3}
        strokeOpacity={filled ? 0.9 : 0.55}
      />
      <path
        d="M12 3.4 C 8.6 7, 15.4 9.2, 12 12 C 8.6 14.8, 15.4 17, 12 20.6"
        fill="none"
        stroke={filled ? '#15120E' : color}
        strokeWidth={1.2}
        strokeOpacity={filled ? 0.85 : 0.5}
        strokeLinecap="round"
      />
    </g>
  </svg>
);

/* ------------------------------------------------------------------ */
/*  MOTIF KIT  — the recolorable ornament pieces from @by_cypher       */
/*  (sparkle, starburst, twinkle badge, checkerboard, scallop).        */
/*  Flat, bold, tatreez-rooted geometry. All take a `color` prop so    */
/*  they recolour per section like the real seasonal kit.              */
/* ------------------------------------------------------------------ */

type MotifProps = {
  size?: number | string;
  color?: string;
  outline?: string;      // optional ink outline
  className?: string;
  style?: React.CSSProperties;
};

/** 4-point sparkle / twinkle. */
export const CySparkle = ({ size = 24, color = GOLD, outline, className, style }: MotifProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
    <path
      d="M12 0 q1.6 8.8 12 12 q-10.4 3.2 -12 12 q-1.6 -8.8 -12 -12 q10.4 -3.2 12 -12 z"
      fill={color}
      stroke={outline}
      strokeWidth={outline ? 1.4 : 0}
      strokeLinejoin="round"
    />
  </svg>
);

/** Spiky starburst sun — a focal backdrop. `points` controls spikiness. */
export const CyStarburst = ({ size = 120, color = GOLD, outline, points = 16, className, style }: MotifProps & { points?: number }) => {
  const cx = 60, cy = 60, rO = 58, rI = 40;
  let d = '';
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rO : rI;
    const a = (Math.PI * i) / points - Math.PI / 2;
    d += `${i === 0 ? 'M' : 'L'}${(cx + Math.cos(a) * r).toFixed(2)} ${(cy + Math.sin(a) * r).toFixed(2)} `;
  }
  d += 'Z';
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className} style={style} aria-hidden="true">
      <path d={d} fill={color} stroke={outline} strokeWidth={outline ? 2 : 0} strokeLinejoin="round" />
    </svg>
  );
};

/** Twinkle badge — sparkle cut out of a filled disc (their coffee-cherry glyph root). */
export const CyTwinkle = ({ size = 28, color = CHERRY, outline = INK, className, style }: MotifProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill={color} stroke={outline} strokeWidth={outline ? 1.4 : 0} />
    <path d="M12 4 q.9 5.3 7 7 q-6.1 1.7 -7 7 q-.9 -5.3 -7 -7 q6.1 -1.7 7 -7 z" fill={outline || '#fff'} />
  </svg>
);

/** Checkerboard row — tatreez edge strip. */
export const CyChecker = ({ cells = 12, cell = 12, color = INK, color2 = 'transparent', className, style }: { cells?: number; cell?: number; color?: string; color2?: string; className?: string; style?: React.CSSProperties }) => (
  <svg width={cells * cell} height={cell * 2} viewBox={`0 0 ${cells * cell} ${cell * 2}`} className={className} style={style} aria-hidden="true" preserveAspectRatio="none">
    {Array.from({ length: cells }).map((_, i) => (
      <g key={i}>
        <rect x={i * cell} y={0} width={cell} height={cell} fill={i % 2 ? color : color2} />
        <rect x={i * cell} y={cell} width={cell} height={cell} fill={i % 2 ? color2 : color} />
      </g>
    ))}
  </svg>
);

/** Scalloped divider — a row of half-circles ("coffee liquid" edge). */
export const CyScallop = ({ scallops = 10, r = 12, color = CREAM, className, style }: { scallops?: number; r?: number; color?: string; className?: string; style?: React.CSSProperties }) => {
  const w = scallops * r * 2;
  let d = `M0 ${r} `;
  for (let i = 0; i < scallops; i++) d += `a ${r} ${r} 0 0 0 ${r * 2} 0 `;
  d += `L${w} ${r * 2} L0 ${r * 2} Z`;
  return (
    <svg width={w} height={r * 2} viewBox={`0 0 ${w} ${r * 2}`} className={className} style={style} aria-hidden="true" preserveAspectRatio="none">
      <path d={d} fill={color} />
    </svg>
  );
};
