/**
 * StampButton — Cypher's canonical letterpress CTA.
 *
 * A struck rubber-stamp button: heavy 2px keyline, hard registration-offset shadow,
 * and a pressed-into-the-page active state. NO arrow affordances — ever (see DESIGN.md).
 * Replaces every rounded "pill + arrow" SaaS button across the site.
 *
 * Usage:
 *   <StampButton href="/#choose-plan" tone="green">Join the club</StampButton>
 *   <StampButton href="https://..." external tone="cream">Explore courses</StampButton>
 *   <StampButton as="button" tone="ink" onClick={...}>Build my plan</StampButton>
 */

import { Link } from 'wouter';

type Tone = 'ink' | 'green' | 'cobalt' | 'gold' | 'cream';
type Size = 'sm' | 'md' | 'lg';

const TONE: Record<Tone, string> = {
  ink: 'bg-black text-[#F4EBDB] shadow-[4px_4px_0_rgba(0,0,0,0.35)]',
  green: 'bg-[#00B18F] text-black shadow-[4px_4px_0_rgba(0,0,0,0.9)]',
  cobalt: 'bg-[#3B2140] text-[#F4EBDB] shadow-[4px_4px_0_rgba(0,0,0,0.9)]',
  gold: 'bg-[#F3C13C] text-black shadow-[4px_4px_0_rgba(0,0,0,0.9)]',
  cream: 'bg-[#FBF5EA] text-black shadow-[4px_4px_0_rgba(0,0,0,0.9)]',
};

const SIZE: Record<Size, string> = {
  sm: 'py-2.5 px-5 text-[12px]',
  md: 'py-3.5 px-7 text-[13px]',
  lg: 'py-4 px-9 text-[14px]',
};

type StampButtonProps = {
  children: React.ReactNode;
  tone?: Tone;
  size?: Size;
  className?: string;
  /** full-width when true */
  block?: boolean;
  /** internal route (wouter), hash anchor, or — with external — an outbound URL */
  href?: string;
  /** render an outbound <a target="_blank"> */
  external?: boolean;
  /** force a <button> instead of a link */
  as?: 'button';
  onClick?: React.MouseEventHandler;
  type?: 'button' | 'submit' | 'reset';
  'data-testid'?: string;
  'aria-label'?: string;
};

export function StampButton({
  children,
  tone = 'ink',
  size = 'md',
  className = '',
  block = false,
  href,
  external = false,
  as,
  ...rest
}: StampButtonProps) {
  const cls = [
    'group inline-flex items-center justify-center gap-2 select-none',
    'font-stamp uppercase tracking-[0.05em] rounded-[3px] border-2 border-black',
    'transition-transform duration-100 ease-out hover:-translate-y-[1px]',
    'active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F]',
    TONE[tone],
    SIZE[size],
    block ? 'w-full' : 'w-fit',
    className,
  ].join(' ');

  if (as === 'button' || !href) {
    return (
      <button className={cls} {...rest}>
        {children}
      </button>
    );
  }

  const isHash = href.startsWith('#') || href.startsWith('/#');
  // mailto:, tel:, and absolute http(s) URLs must be plain anchors, never wouter routes.
  const isProtocol = /^(mailto:|tel:|https?:\/\/)/i.test(href);
  if (external || isProtocol || isHash) {
    const newTab = external || /^https?:\/\//i.test(href);
    return (
      <a
        href={href}
        {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={cls}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
