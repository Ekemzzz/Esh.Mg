import { useEffect, useRef, useState } from 'react';

/**
 * One shared IntersectionObserver for the whole page, reproducing the legacy
 * reveal exactly: threshold 0.12, fires once, and everything that crosses the
 * line in the same callback cascades 0.1s apart.
 */
const pending = new Map();
let observer = null;

function ensureObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer;
  observer = new IntersectionObserver(
    (entries) => {
      let batch = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const done = pending.get(entry.target);
        if (!done) return;
        entry.target.style.transitionDelay = `${batch * 0.1}s`;
        pending.delete(entry.target);
        observer.unobserve(entry.target);
        done();
        batch += 1;
      });
    },
    { threshold: 0.12 },
  );
  return observer;
}

/** Attach the reveal behaviour to a node. Returns [ref, visible]. */
export function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const obs = ensureObserver();
    // No observer support (or a server render): show the element outright.
    if (!el || !obs) {
      setVisible(true);
      return undefined;
    }
    pending.set(el, () => setVisible(true));
    obs.observe(el);
    return () => {
      pending.delete(el);
      obs.unobserve(el);
    };
  }, []);

  return [ref, visible];
}
