import React from 'react';
import { flagFor, type FlagSpec } from '@/lib/originFlavour';

interface RoasterStampProps {
  origin: string;
  process: string;
  dark?: boolean;
}

/** A tiny flat-colour national flag chip — the origin's real flag stripes. */
export function CountryFlag({ flag, className = '' }: { flag: FlagSpec; className?: string }) {
  const base = `relative inline-flex h-[11px] w-[16px] shrink-0 overflow-hidden rounded-[1.5px] border border-black/40 ${className}`;

  if (flag.dir === 'brazil') {
    const [field, diamond, disc] = flag.stripes;
    return (
      <span className={base} style={{ backgroundColor: field }} aria-hidden="true">
        <span className="absolute left-1/2 top-1/2 h-[8px] w-[8px] -translate-x-1/2 -translate-y-1/2 rotate-45" style={{ backgroundColor: diamond }} />
        <span className="absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ backgroundColor: disc }} />
      </span>
    );
  }

  if (flag.dir === 'diag') {
    const [a, b, c] = flag.stripes;
    return (
      <span
        className={base}
        style={{ background: `linear-gradient(135deg, ${a} 0 38%, ${b} 38% 62%, ${c ?? b} 62% 100%)` }}
        aria-hidden="true"
      />
    );
  }

  // horizontal bands stack vertically (flex-col); vertical bands sit side by side (flex-row)
  return (
    <span className={`${base} ${flag.dir === 'v' ? 'flex-row' : 'flex-col'}`} aria-hidden="true">
      {flag.stripes.map((c, i) => (
        <span key={i} className="flex-1 self-stretch" style={{ backgroundColor: c }} />
      ))}
    </span>
  );
}

/**
 * Signature Cypher roaster's bag stamp:
 * Two crisp squared 4px mono stamps side-by-side: [ORIGIN] [PROCESS].
 */
export function RoasterStamp({ origin, process, dark = false }: RoasterStampProps) {
  const cleanOrigin = origin.replace(/^Single Origin\s*·\s*/i, '').trim();
  const cleanProcess = process.split('·')[0].trim();
  const flag = flagFor(origin);

  const base = dark
    ? 'border-white/25 text-[#FBF5EA] bg-white/[0.06]'
    : 'border-black/22 text-[#202223] bg-[#F4EBDB]';

  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      <span
        className={`inline-flex items-center gap-1.5 font-stamp text-[10px] font-semibold uppercase tracking-[0.06em] px-1.5 py-0.5 rounded-[4px] border leading-tight ${base}`}
      >
        {flag && <CountryFlag flag={flag} />}
        {cleanOrigin}
      </span>
      <span
        className={`inline-flex items-center font-stamp text-[10px] font-medium uppercase tracking-[0.06em] px-1.5 py-0.5 rounded-[4px] border leading-tight ${base}`}
      >
        {cleanProcess}
      </span>
    </span>
  );
}

interface StampTagProps {
  children: React.ReactNode;
  tone?: 'muted' | 'ink' | 'green' | 'cobalt' | 'cherry' | 'gold' | 'purple' | 'dark';
  /** Optional leading colour dot — used for tasting-note swatches. */
  dotColor?: string;
}

export function StampTag({ children, tone = 'muted', dotColor }: StampTagProps) {
  const styles: Record<NonNullable<StampTagProps['tone']>, string> = {
    muted: 'border-black/18 text-[#45494B] bg-[#F4EBDB]',
    ink: 'border-black text-white bg-black',
    green: 'border-black/20 text-black bg-[#00B18F]',
    cobalt: 'border-[#334FB4] text-white bg-[#334FB4]',
    cherry: 'border-[#E23A2E] text-white bg-[#E23A2E]',
    gold: 'border-black/20 text-black bg-[#F6B50B]',
    purple: 'border-[#9A5FC0] text-white bg-[#9A5FC0]',
    dark: 'border-white/22 text-[#FBF5EA] bg-white/[0.08]',
  };

  return (
    <span
      className={`inline-flex items-center font-stamp text-[10.5px] font-semibold uppercase tracking-[0.05em] px-2 py-0.5 rounded-[4px] border leading-tight ${styles[tone]}`}
    >
      {dotColor && (
        <span
          className="mr-1.5 h-[7px] w-[7px] shrink-0 rounded-full border border-black/35"
          style={{ backgroundColor: dotColor }}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

interface ArabicKickerProps {
  ar: string;
  en?: string;
  dark?: boolean;
  onColorBlock?: boolean;
  align?: 'left' | 'center';
}

/**
 * Tasteful bilingual Arabic + English section kicker.
 */
export function ArabicKicker({ ar, en, dark = false, onColorBlock = false, align = 'left' }: ArabicKickerProps) {
  return (
    <div
      className={`flex items-center gap-2.5 mb-2 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      }`}
    >
      <span
        dir="rtl"
        lang="ar"
        className={`font-arabic text-[15px] font-bold leading-none ${
          onColorBlock ? 'text-white' : dark ? 'text-[#00B18F]' : 'text-[#334FB4]'
        }`}
      >
        {ar}
      </span>
      {en && (
        <>
          <span className={dark || onColorBlock ? 'text-white/45' : 'text-black/25'}>/</span>
          <span
            className={`text-[13px] font-semibold ${
              dark || onColorBlock ? 'text-white/80' : 'text-[#45494B]'
            }`}
          >
            {en}
          </span>
        </>
      )}
    </div>
  );
}
