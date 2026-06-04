import { useEffect, useRef, useState } from 'react';

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Animates a number from its previous value to `target` over `duration` ms.
 * Uses requestAnimationFrame — no dependencies beyond React.
 * When target changes mid-animation the counter starts from the current
 * displayed value so rapid slider drags stay smooth and never jump.
 */
export function useCountUp(target: number, duration = 400): number {
  const [displayed, setDisplayed] = useState(target);

  // Track the current interpolated value so mid-flight re-triggers start
  // from wherever the animation currently is, not from the previous target.
  const currentRef = useRef(target);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const from = currentRef.current;
    const to = target;

    if (from === to) return;

    // Cancel any in-flight animation before starting a new one.
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    let startTime: number | null = null;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = from + (to - from) * easeOutCubic(progress);

      currentRef.current = value;
      setDisplayed(value);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        currentRef.current = to;
        setDisplayed(to);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [target, duration]);

  return displayed;
}
