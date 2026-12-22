/**
 * EngravedDivider — a thin engraved rule with a centered coffee-cherry seal
 * flanked by engraved botanical coffee sprigs.
 *
 * Dropped between major sections so the page reads as one continuous printed sheet
 * rather than stacked SaaS blocks. Double hairline + dashed inner line = engraving;
 * the center mark is a struck coffee-cherry seal with laurel-like sprigs, echoing
 * the engraved ornament on Cypher's bag labels. See DESIGN.md §4.
 */

import { BotanicalCoffeeBranch } from '@/components/PrintAccents';

type Props = {
  /** colour of the center seal + rules */
  tone?: 'ink' | 'green' | 'cobalt' | 'gold' | 'cherry';
  /** background band the divider sits on; defaults to cream */
  className?: string;
};

const COLOR: Record<NonNullable<Props['tone']>, string> = {
  ink: '#202223',
  green: '#00B18F',
  cobalt: '#334FB4',
  gold: '#F3C13C',
  cherry: '#E23A2E',
};

function Rules({ c, side }: { c: string; side: 'left' | 'right' }) {
  return (
    <div className={`flex-1 flex flex-col gap-[3px] ${side === 'left' ? 'pr-3' : 'pl-3'}`}>
      <span className="h-px w-full" style={{ backgroundColor: c, opacity: 0.55 }} />
      <span
        className="h-px w-full"
        style={{
          backgroundImage: `repeating-linear-gradient(to ${side === 'left' ? 'right' : 'left'}, ${c} 0 5px, transparent 5px 10px)`,
          opacity: 0.4,
        }}
      />
    </div>
  );
}

export function EngravedDivider({ tone = 'ink', className = '' }: Props) {
  const c = COLOR[tone];
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center py-7 ${className}`}
    >
      <Rules c={c} side="left" />

      {/* left engraved coffee sprig (mirrored, pointing inward) */}
      <span className="shrink-0 -scale-x-100 opacity-70" style={{ color: c }}>
        <BotanicalCoffeeBranch variant="sprig" className="w-11 h-5" />
      </span>

      {/* center coffee-cherry seal */}
      <svg width="30" height="30" viewBox="0 0 40 40" className="shrink-0 mx-1.5" style={{ color: c }}>
        <g fill="none" stroke="currentColor" strokeWidth="1.3">
          <circle cx="20" cy="20" r="13" opacity="0.5" />
          <circle cx="20" cy="20" r="9.5" opacity="0.8" strokeDasharray="2 2.4" />
        </g>
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <path d="M20 9 C20 13 17 14 15.5 16" opacity="0.8" />
          <path d="M20 9 C20 13 23 14 24.5 16" opacity="0.8" />
        </g>
        <circle cx="16" cy="20" r="3.4" fill="currentColor" opacity="0.9" />
        <circle cx="24" cy="20" r="3.4" fill="currentColor" opacity="0.9" />
      </svg>

      {/* right engraved coffee sprig (pointing inward) */}
      <span className="shrink-0 opacity-70" style={{ color: c }}>
        <BotanicalCoffeeBranch variant="sprig" className="w-11 h-5" />
      </span>

      <Rules c={c} side="right" />
    </div>
  );
}
