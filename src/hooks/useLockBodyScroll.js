import { useEffect, useState } from 'react';

/**
 * Body scroll lock. Legacy unioned every overlay into one `is-locked` class by
 * sniffing the DOM on each change; here each open layer claims a token and the
 * body stays locked while the count is above zero.
 */
let lockCount = 0;
const listeners = new Set();

function claim(locked) {
  lockCount = Math.max(0, lockCount + (locked ? 1 : -1));
  const any = lockCount > 0;
  if (typeof document !== 'undefined') {
    document.body.dataset.locked = String(any);
  }
  listeners.forEach((fn) => fn(any));
}

export function useLockBodyScroll(locked) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    listeners.add(setActive);
    return () => listeners.delete(setActive);
  }, []);

  useEffect(() => {
    if (!locked) return undefined;
    claim(true);
    return () => claim(false);
  }, [locked]);

  return active;
}

/** True while any layer on the page has the body locked. */
export function useAnyScrollLock() {
  const [active, setActive] = useState(() => lockCount > 0);
  useEffect(() => {
    listeners.add(setActive);
    setActive(lockCount > 0);
    return () => listeners.delete(setActive);
  }, []);
  return active;
}
