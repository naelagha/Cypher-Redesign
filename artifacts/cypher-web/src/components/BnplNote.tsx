import { formatDhs } from '@/lib/catalog';
import { payInFour } from '@/lib/machines';

/**
 * UAE "buy-now-pay-later" split-payment note — a top-regional conversion lever
 * for baskets over ~Dhs 200. Front-end messaging only; the actual BNPL option
 * is served by the store's checkout (Tabby / Tamara), to be confirmed/enabled there.
 */
export default function BnplNote({
  amount,
  tone = 'light',
  className = '',
}: {
  amount: number;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  if (amount < 200) return null;
  const { each } = payInFour(amount);
  const dark = tone === 'dark';
  return (
    <p
      className={`inline-flex flex-wrap items-center gap-1.5 text-[12px] leading-snug ${dark ? 'text-white/85' : 'text-[#45494B]'} ${className}`}
      data-testid="bnpl-note"
    >
      <span
        className={`font-stamp text-[9px] uppercase tracking-[.08em] px-1.5 py-0.5 rounded-[3px] border ${
          dark ? 'border-white/40 text-white' : 'border-black/25 text-black'
        }`}
      >
        Pay in 4
      </span>
      <span>
        <strong className="tabular-nums">{formatDhs(each)}</strong>/mo · interest-free with Tabby or Tamara
      </span>
    </p>
  );
}
