import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAnyScrollLock } from '../../hooks/useLockBodyScroll';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

const BASE =
  'fixed right-[calc(1.5rem_+_var(--si-right))] z-[140] flex h-11 w-11 items-center justify-center rounded-pill border border-line bg-paper text-ink shadow-veil transition-[box-shadow,border-color,color] duration-[400ms] ease-editorial hover:border-line-hover hover:shadow-lift';

/**
 * Up/down shortcuts. The top button appears past 300px of scroll, the footer
 * one disappears once the page is already at its end — same thresholds as the
 * legacy scroll handler, which also fired once on load.
 */
export function ScrollButtons() {
  const [state, setState] = useState({ up: false, atBottom: false });
  const locked = useAnyScrollLock();
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const atBottom =
        window.innerHeight + scrolled >= document.documentElement.scrollHeight - 10;
      const up = scrolled > 300;
      setState((prev) => (prev.up === up && prev.atBottom === atBottom ? prev : { up, atBottom }));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const behavior = reduce ? 'auto' : 'smooth';
  const toTop = () => window.scrollTo({ top: 0, behavior });
  const toFooter = () => {
    const footer = document.querySelector('footer');
    if (footer) footer.scrollIntoView({ behavior });
  };

  const shared = {
    // initial={false} starts the buttons at their true visibility instead of
    // animating in from nothing on first paint.
    initial: false,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <>
      <motion.button
        {...shared}
        animate={{
          opacity: state.up && !locked ? 1 : 0,
          scale: state.up && !locked ? 1 : 0.8,
          pointerEvents: state.up && !locked ? 'auto' : 'none',
        }}
        type="button"
        aria-label="Back to top"
        className={`${BASE} bottom-[calc(5rem_+_var(--si-bottom))]`}
        onClick={toTop}
      >
        <ArrowUp size={17} aria-hidden="true" />
      </motion.button>
      <motion.button
        {...shared}
        animate={{
          opacity: !state.atBottom && !locked ? 1 : 0,
          scale: !state.atBottom && !locked ? 1 : 0.8,
          pointerEvents: !state.atBottom && !locked ? 'auto' : 'none',
        }}
        type="button"
        aria-label="Go to footer"
        className={`${BASE} bottom-[calc(1.5rem_+_var(--si-bottom))]`}
        onClick={toFooter}
      >
        <ArrowDown size={17} aria-hidden="true" />
      </motion.button>
    </>
  );
}

export default ScrollButtons;
