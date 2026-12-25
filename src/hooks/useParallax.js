import { useMotionValue, useScroll } from 'framer-motion';
import { useFinePointer, usePrefersReducedMotion } from './useMediaQuery';

/**
 * The hero's scroll readout: 0 while the section fills the screen, 1 as it leaves,
 * so a caller can hang any distance it likes off one subscription.
 *
 * This is the one place `prefers-reduced-motion` has to be handled by hand.
 * `MotionConfig reducedMotion="user"` governs transitions between values, and a
 * MotionValue fed by `useScroll` is not a transition — it is a readout. So the
 * readout is pinned to zero instead, which leaves every transform it drives at rest.
 *
 * Touch is treated the same way: a transform chasing a momentum scroll reads as
 * rubber-banding on a phone, so the drift is a pointer-and-wheel nicety. The
 * subscription itself is Framer's one shared, passive, rAF-throttled scroll handler
 * — not a listener per element — and it drives nothing when it is pinned.
 */
export function useParallax(ref) {
  const reduce = usePrefersReducedMotion();
  const finePointer = useFinePointer();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const idle = useMotionValue(0);
  return reduce || !finePointer ? idle : scrollYProgress;
}

export default useParallax;
