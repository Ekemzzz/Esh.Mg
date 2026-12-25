import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAnyScrollLock } from '../../hooks/useLockBodyScroll';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { DUR, EASE } from '../../utils/motion';

const BASE =
  'fixed right-[calc(1.5rem_+_var(--si-right))] z-[140] flex h-11 w-11 items-center justify-center rounded-pill border border-line bg-paper text-ink shadow-veil transition-[box-shadow,border-color,color] duration-[400ms] ease-editorial hover:border-line-hover hover:shadow-lift';

/**
 * Up/down shortcuts. The top button appears past 300px of scroll, the footer
 * one disappears once the page is already at its end — same thresholds as the
 * legacy scroll handler, which also fired once on load. Both stay away over the
 * hero, whose bottom rail owns that edge of the screen.
 *
 * This is the only scroll listener in the system, and it is the kind that has to be
 * one: "far enough down" and "already at the end" are positions in the document, not
 * intersections. It is passive, and `setState` returns the previous object whenever
 * neither flag changed, so a scroll that alters nothing re-renders nothing. Every
 * reveal on the page goes through IntersectionObserver instead (ui/Enter), and the
 * one scroll-driven transform goes through Framer's shared rAF (hooks/useParallax).
 *
 * They are also the only animated elements on the page that do not carry `data-anim`:
 * without script a press here does nothing at all — `window.scrollTo` is the whole
 * mechanism — so staying out of the static page is the honest state, not a defect.
 */
export function ScrollButtons({ overHero = false }) {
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

  const free = !locked && !overHero;

  const shared = {
    // initial={false} starts the buttons at their true visibility instead of
    // animating in from nothing on first paint.
    initial: false,
    transition: { duration: DUR.enter, ease: EASE },
  };

  return (
    <>
      <motion.button
        {...shared}
        animate={{
          opacity: free && state.up ? 1 : 0,
          scale: free && state.up ? 1 : 0.8,
          pointerEvents: free && state.up ? 'auto' : 'none',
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
          opacity: free && !state.atBottom ? 1 : 0,
          scale: free && !state.atBottom ? 1 : 0.8,
          pointerEvents: free && !state.atBottom ? 'auto' : 'none',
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
