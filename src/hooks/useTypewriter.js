import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './useMediaQuery';

/**
 * Two-line typewriter for the hero headline — 95ms per character, a 250ms
 * breath between the lines, and the caret hands from line one to line two and
 * keeps blinking. Returns `caret: 0` (no caret) under prefers-reduced-motion,
 * with both lines already complete.
 */
export function useTypewriter(line1, line2, { speed = 95, gap = 250 } = {}) {
  const reduce = usePrefersReducedMotion();
  const [typed, setTyped] = useState({ a: line1, b: line2 });
  const [caret, setCaret] = useState(0);

  useEffect(() => {
    if (reduce) {
      setTyped({ a: line1, b: line2 });
      setCaret(0);
      return undefined;
    }

    let cancelled = false;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    setTyped({ a: '', b: '' });
    setCaret(1);

    let i = 0;
    const typeA = () => {
      if (cancelled) return;
      if (i < line1.length) {
        i += 1;
        setTyped((t) => ({ ...t, a: line1.slice(0, i) }));
        later(typeA, speed);
      } else {
        i = 0;
        setCaret(2);
        later(typeB, gap);
      }
    };

    const typeB = () => {
      if (cancelled) return;
      if (i < line2.length) {
        i += 1;
        setTyped((t) => ({ ...t, b: line2.slice(0, i) }));
        later(typeB, speed);
      }
    };

    typeA();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [line1, line2, speed, gap, reduce]);

  return { ...typed, caret };
}
