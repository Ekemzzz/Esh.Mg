import { useEffect, useState } from 'react';

/**
 * Highlights the nav link whose section occupies the middle band of the
 * viewport. Same observer band as the legacy script: -40% top / -55% bottom.
 */
export function useScrollSpy(ids, rootMargin = '-40% 0px -55% 0px') {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el) => el != null);
    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin, threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids.join('|'), rootMargin]);

  return activeId;
}
