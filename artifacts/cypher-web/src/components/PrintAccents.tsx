import React from 'react';

interface SparkleProps {
  className?: string;
  size?: number;
  color?: string;
}

/**
 * Cypher's recurring four-point gold star / sparkle print mark (✦).
 */
export function SparkleMark({
  className = '',
  size = 16,
  color = '#F3C13C',
}: SparkleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      <path
        d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z"
        fill={color}
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface BotanicalBranchProps {
  className?: string;
  variant?: 'branch' | 'sprig';
}

/**
 * Fine-stroke single-colour botanical coffee-branch & cherry engraving accent.
 */
export function BotanicalCoffeeBranch({
  className = 'w-9 h-10 text-[#0A8A6F]',
  variant = 'branch',
}: BotanicalBranchProps) {
  if (variant === 'sprig') {
    return (
      <svg
        viewBox="0 0 64 28"
        fill="none"
        aria-hidden="true"
        className={`inline-block shrink-0 pointer-events-none select-none ${className}`}
      >
        <path
          d="M4 18C18 17 36 14 58 9"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M16 17C14 11 18 6 24 5C25 11 22 15 16 17Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M29 15C28 9 32 4 39 3C39 9 36 14 29 15Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M42 12C43 7 47 3 53 3C52 8 48 12 42 12Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M23 16C25 22 30 25 36 24C34 19 29 16 23 16Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="44" cy="17.5" r="2.6" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="50" cy="15.5" r="2.4" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 48 56"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 pointer-events-none select-none ${className}`}
    >
      <path
        d="M23 53C23 38 22 23 13 8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M22 41C14 41 9 37 8 30C15 29 21 33 22 41Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M20 30C14 29 10 25 10 18C16 18 20 22 20 30Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M23 46C31 45 36 41 37 34C30 34 24 38 23 46Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M20 20C23 14 28 10 34 10C33 17 28 21 20 20Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M14 14C10 12 8 9 8 5C12 6 15 9 15 14Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Coffee cherries */}
      <circle cx="30" cy="25" r="3" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="32" cy="31" r="2.8" stroke="currentColor" strokeWidth="1.25" />
      <path d="M22 27L27 25.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M22.5 31L29 31" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

interface CoffeeCherrySprigProps {
  className?: string;
  size?: number;
  flip?: boolean;
}

/**
 * Authentic Cypher coffee-cherry sprig — the botanical that frames the roastery's
 * Arabic-calligraphy artwork on Instagram: an engraved ink branch with teal leaves
 * and solid red cherries (ripe coffee fruit). Two-spot colour over an ink outline,
 * in the same register as the bag engravings. Decorative only.
 */
export function CoffeeCherrySprig({
  className = '',
  size = 46,
  flip = false,
}: CoffeeCherrySprigProps) {
  const INK = '#15120E';
  const LEAF = '#0A8A6F';
  const CHERRY = '#D83A2C';
  return (
    <svg
      width={size}
      height={(size * 34) / 64}
      viewBox="0 0 64 34"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
    >
      {/* arcing stem */}
      <path d="M3 26C18 24 33 18 61 6" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
      {/* leaves — teal fill, ink keyline + centre vein */}
      <g stroke={INK} strokeWidth="1.1" strokeLinejoin="round">
        <path d="M15 23C12.5 16.5 16.5 10.5 24 9.5C25 16 21.5 21 15 23Z" fill={LEAF} />
        <path d="M19.5 22.2C21 17.5 23.4 13.8 24 9.8" fill="none" strokeWidth="0.8" />
        <path d="M31 17.5C29 11 33 5 40.5 4C41 10.5 37.5 15.6 31 17.5Z" fill={LEAF} />
        <path d="M35.2 16.7C36.5 12 38.8 8.3 40.5 4.3" fill="none" strokeWidth="0.8" />
        <path d="M25 24.5C27.5 29.5 33 31.5 39 30C37 24.8 31.5 22.8 25 24.5Z" fill={LEAF} />
        <path d="M30 26C33 27.6 36 29 38.6 30" fill="none" strokeWidth="0.8" />
      </g>
      {/* ripe cherries — solid red with ink keyline + a struck highlight */}
      <g stroke={INK} strokeWidth="1.1">
        <circle cx="47" cy="18" r="4.4" fill={CHERRY} />
        <circle cx="54.5" cy="14.5" r="4" fill={CHERRY} />
        <path d="M45.4 16.1a1.6 1.6 0 0 1 2 0.3" fill="none" stroke="#F7EFDF" strokeWidth="0.9" strokeLinecap="round" />
        <path d="M53 12.8a1.4 1.4 0 0 1 1.8 0.3" fill="none" stroke="#F7EFDF" strokeWidth="0.9" strokeLinecap="round" />
        <path d="M47 13.6 48 10.4M54.5 10.5 55.6 7.6" stroke={INK} strokeWidth="0.9" strokeLinecap="round" />
      </g>
    </svg>
  );
}

interface PrintRosetteSealProps {
  text?: string;
  centerLabel?: string;
  idSuffix: string;
  sizeClass?: string;
  className?: string;
}

/**
 * Circular scalloped stamp/rosette seal with curved rotating text.
 */
export function PrintRosetteSeal({
  text = 'SPECIAL RELEASE · ROASTED IN DUBAI · ',
  centerLabel = 'CYP',
  idSuffix,
  sizeClass = 'w-[96px] h-[96px] sm:w-[108px] sm:h-[108px]',
  className = '',
}: PrintRosetteSealProps) {
  const pathId = `cypher-rosette-${idSuffix}`;
  return (
    <div
      className={`relative rounded-full bg-[#FBF5EA] border-2 border-black flex items-center justify-center select-none shadow-[2px_2px_0_rgba(0,0,0,0.2)] ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      {/* Inner dashed print ring */}
      <div className="absolute inset-[4px] rounded-full border border-dashed border-black/35 pointer-events-none" />
      <svg viewBox="0 0 120 120" className="w-[90%] h-[90%] animate-stamp-spin">
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -41, 0 a 41,41 0 1,1 82,0 a 41,41 0 1,1 -82,0"
          />
        </defs>
        <text
          fill="#000000"
          fontSize="7.8"
          fontWeight="600"
          fontFamily="'IBM Plex Mono', monospace"
          letterSpacing="1.45"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute font-display text-[12px] text-black tracking-tight">
        {centerLabel}
      </span>
    </div>
  );
}

interface ScallopEdgeProps {
  fill: string;
  position?: 'top' | 'bottom';
  className?: string;
}

/**
 * Subtle scalloped wave edge echoing Cypher's printed poster borders.
 */
export function ScallopEdge({
  fill,
  position = 'top',
  className = '',
}: ScallopEdgeProps) {
  const isTop = position === 'top';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-10 h-[10px] overflow-hidden leading-none ${
        isTop ? 'top-0' : 'bottom-0 rotate-180'
      } ${className}`}
    >
      <svg
        className="w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 1200 10"
        fill="none"
      >
        <defs>
          <pattern
            id={`scallop-${fill.replace('#', '')}-${position}`}
            x="0"
            y="0"
            width="24"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 0 H24 V2 Q12 10 0 2 Z" fill={fill} />
          </pattern>
        </defs>
        <rect
          width="1200"
          height="10"
          fill={`url(#scallop-${fill.replace('#', '')}-${position})`}
        />
      </svg>
    </div>
  );
}
