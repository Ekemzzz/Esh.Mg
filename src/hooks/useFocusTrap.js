import { useEffect } from 'react';

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * Keeps tabbing inside `ref` while `active`, moves focus to the first (or
 * explicitly requested) control on open, and returns it on close. The legacy
 * overlays had no trap at all — tabbing escaped into the page behind them.
 */
export function useFocusTrap(ref, active, options = {}) {
  const { initialFocus, restoreFocus = true } = options;

  useEffect(() => {
    const node = ref.current;
    if (!active || !node) return undefined;

    // Focus already inside means this is a re-activation (the lightbox handed the
    // trap back), so there is nothing to remember and nowhere new to send focus.
    const resumed = node.contains(document.activeElement);
    const previouslyFocused = resumed ? null : document.activeElement;

    const focusables = () =>
      Array.from(node.querySelectorAll(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );

    const target =
      (typeof initialFocus === 'function' ? initialFocus() : initialFocus) || focusables()[0];
    if (!resumed && target) target.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!node.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    node.addEventListener('keydown', onKeyDown);
    return () => {
      node.removeEventListener('keydown', onKeyDown);
      if (restoreFocus && previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [ref, active, initialFocus, restoreFocus]);
}
