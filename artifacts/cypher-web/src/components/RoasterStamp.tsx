import React from 'react';

interface RoasterStampProps {
  origin: string;
  process: string;
  dark?: boolean;
}

/**
 * Signature "Decypher" detail: a squared roaster's-bag ink stamp
 * showing Origin + Process in mono small-caps with a crisp hairline border.
 */
export function RoasterStamp({ origin, process, dark = false }: RoasterStampProps) {
  const cleanOrigin = origin.replace(/^Single Origin\s*·\s*/i, '').trim();
  const cleanProcess = process.split('·')[0].trim();

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-stamp text-[10.5px] font-medium uppercase tracking-[0.06em] px-2 py-0.5 rounded-[4px] border leading-tight ${
        dark
          ? 'border-white/25 text-[#D8D2C8] bg-white/[0.04]'
          : 'border-[#231712]/22 text-[#544A41] bg-[#F2ECE1]'
      }`}
    >
      <span>{cleanOrigin}</span>
      <span className="opacity-40">/</span>
      <span>{cleanProcess}</span>
    </span>
  );
}

interface StampTagProps {
  children: React.ReactNode;
  tone?: 'muted' | 'ink' | 'accent' | 'terracotta' | 'dark';
}

export function StampTag({ children, tone = 'muted' }: StampTagProps) {
  const styles: Record<NonNullable<StampTagProps['tone']>, string> = {
    muted: 'border-[#231712]/16 text-[#574E45] bg-[#F5F1E9]',
    ink: 'border-[#231712] text-[#FAF8F4] bg-[#231712]',
    accent: 'border-[#007A62]/40 text-[#006854] bg-[#EDF5F2]',
    terracotta: 'border-[#8F4B32]/35 text-[#7A3D27] bg-[#F5EBE6]',
    dark: 'border-white/20 text-[#DFD9CF] bg-white/[0.06]',
  };

  return (
    <span
      className={`inline-flex items-center font-stamp text-[10.5px] font-medium uppercase tracking-[0.05em] px-2 py-0.5 rounded-[4px] border leading-tight ${styles[tone]}`}
    >
      {children}
    </span>
  );
}
