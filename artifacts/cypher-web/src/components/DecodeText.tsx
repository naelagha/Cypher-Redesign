import { useEffect, useRef, useState } from 'react';

/**
 * Cypher's signature motif made literal: text that decrypts from cipher glyphs
 * into the real word. "A cup is a code." Resolves left-to-right.
 *
 * - trigger="view": decodes once when scrolled into view (for headlines)
 * - trigger="change": re-decodes whenever `text` changes (for the interactive)
 * Reduced-motion and no-IO fall back to plain text instantly, so it's always
 * legible and accessible.
 */

// Cipher-appropriate glyphs only — Latin letters, Latin + Arabic-Indic digits and
// صفر ("zero"/sifr, the brand's own meaning). No stray punctuation, so the effect
// reads as decoding rather than glitching.
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789٠١٢٣٤٥٦٧٨٩صفر'.split('');
const rand = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

type Props = {
  text: string;
  trigger?: 'view' | 'change';
  className?: string;
  /** scramble duration in ms */
  duration?: number;
  as?: 'span' | 'div' | 'h2' | 'h3';
};

function prefersReduced() {
  return typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function DecodeText({
  text,
  trigger = 'view',
  className = '',
  duration = 900,
  as = 'span',
}: Props) {
  const [display, setDisplay] = useState(trigger === 'change' ? text : text);
  const ref = useRef<HTMLSpanElement>(null);
  const raf = useRef<number>();

  const run = () => {
    if (prefersReduced()) { setDisplay(text); return; }
    const chars = text.split('');
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(p * chars.length);
      let out = '';
      for (let i = 0; i < chars.length; i++) {
        const c = chars[i];
        if (c === ' ' || c === '\n') { out += c; continue; }
        out += i < revealed ? c : rand();
      }
      setDisplay(out);
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else setDisplay(text);
    };
    cancelAnimationFrame(raf.current!);
    raf.current = requestAnimationFrame(tick);
  };

  // trigger: change
  useEffect(() => {
    if (trigger !== 'change') return;
    run();
    return () => cancelAnimationFrame(raf.current!);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, trigger]);

  // trigger: view
  useEffect(() => {
    if (trigger !== 'view') return;
    const el = ref.current;
    if (!el || prefersReduced() || !('IntersectionObserver' in window)) { setDisplay(text); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { run(); io.disconnect(); }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf.current!); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger, text]);

  const Tag = as as any;
  return (
    <Tag ref={ref} className={className}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{text}</span>
    </Tag>
  );
}
