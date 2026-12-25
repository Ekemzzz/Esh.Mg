import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { EASE } from '../utils/motion';
import { usePrefersReducedMotion } from './useMediaQuery';

/**
 * Counts from 0 to `target` the first time the element is 60% in view.
 * 1,400ms on the site's one curve, so the digits decelerate into place; under
 * prefers-reduced-motion the final number is shown immediately.
 */
export function useCountUp(target, { duration = 1.4, threshold = 0.6 } = {}) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: threshold, once: true });
  const reduce = usePrefersReducedMotion();
  const [value, setValue] = useState(() => target);
  const started = useRef(false);

  useEffect(() => {
    if (reduce || !inView || started.current) return;
    started.current = true;
    const controls = animate(0, target, {
      duration,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, target, duration]);

  return { ref, value };
}
