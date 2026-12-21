import { useEffect, useState } from 'react';

/** Subscribes to a media query and re-renders when it flips. */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/** Mouse/trackpad led screens — the custom cursor and spotlight only run here. */
export function useFinePointer() {
  return useMediaQuery('(hover: hover) and (pointer: fine)');
}

/** Desktop navigation starts at 961px, matching the legacy off-canvas cutoff. */
export function useDesktopNav() {
  return useMediaQuery('(min-width: 961px)');
}
