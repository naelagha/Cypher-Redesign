import { useEffect } from 'react';
import { useLocation } from 'wouter';

/**
 * Site-wide scroll-reveal. Mount once near the app root.
 *
 * It finds every [data-reveal] element, arms it (hidden + offset) and reveals it
 * on scroll-in via a single shared IntersectionObserver. Robust by construction:
 * if JS never runs, or the viewer prefers reduced motion, or IntersectionObserver
 * is unavailable, nothing is armed and all content stays fully visible.
 *
 * Per-element stagger: set inline style `--cy-d` (e.g. style={{ '--cy-d': '120ms' }})
 * or attribute data-reveal-delay="120".
 */
export default function ScrollReveal() {
  // Re-arm on every route change: sub-pages are lazy-mounted after the first
  // scan window, so without this their [data-reveal] content never animates
  // when reached via in-app navigation (only on a direct page load).
  const [location] = useLocation();
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('cy-in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' }
    );

    // A couple of scans catch late-mounting (lazy / hydrated) content.
    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.cy-armed)').forEach(el => {
        const delay = el.getAttribute('data-reveal-delay');
        if (delay) el.style.setProperty('--cy-d', `${delay}ms`);
        el.classList.add('cy-reveal', 'cy-armed');
        const r = el.getBoundingClientRect();
        // Already in view on load → reveal next frame (no flash of hidden content).
        if (r.top < window.innerHeight * 0.92) {
          requestAnimationFrame(() => el.classList.add('cy-in'));
        } else {
          io.observe(el);
        }
      });
    };

    scan();
    const t1 = window.setTimeout(scan, 300);
    const t2 = window.setTimeout(scan, 1200);

    return () => {
      io.disconnect();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [location]);

  return null;
}
