import { useEffect, useRef } from 'react';
import { useFinePointer } from '../../hooks/useMediaQuery';

/**
 * Anything that already shows the custom cursor feedback. The legacy list keyed off
 * class names like `.service-card`; the React port tags the same cards with
 * `data-hover` instead, since they now carry Tailwind utilities rather than names.
 */
const HOVERABLE = 'a, button, [data-hover="true"]';

/**
 * Custom cursor, lerped ring and the spotlight that trails it — one rAF loop
 * for all three, exactly as the legacy script drove them. Never mounted on
 * touch or stylus-led pointers, which keep the native cursor.
 */
export function CursorLayer() {
  const finePointer = useFinePointer();
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!finePointer) return undefined;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let live = false;
    let frame = 0;

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      const root = document.documentElement;
      root.style.setProperty('--sx', `${rx}px`);
      root.style.setProperty('--sy', `${ry}px`);
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event) => {
      mx = event.clientX;
      my = event.clientY;
      if (live) return;
      rx = mx;
      ry = my;
      live = true;
      frame = requestAnimationFrame(tick);
    };

    const hoverTarget = (node) =>
      node instanceof Element ? node.closest(HOVERABLE) : null;

    let hovering = false;
    const apply = (state) => {
      if (hovering === state) return;
      hovering = state;
      ring.dataset.hovered = String(state);
    };

    /* Both marks are fixed at the document root, outside every section, so the
       `[data-surface='dark']` role remap in base.css never reaches them. The surface
       is read from underneath instead — one `closest` walk, on the same delegated
       events that already decide the hover state, so nothing runs per frame. */
    let onDark = false;
    const applySurface = (node) => {
      const next = node instanceof Element && Boolean(node.closest('[data-surface="dark"]'));
      if (onDark === next) return;
      onDark = next;
      dot.dataset.onDark = String(next);
      ring.dataset.onDark = String(next);
    };

    const paint = (node) => {
      apply(Boolean(hoverTarget(node)));
      applySurface(node);
    };

    // Delegated: the legacy script grabbed a static NodeList at load, which only
    // worked because the DOM never changed. Gallery thumbs mount on demand.
    const onOver = (event) => paint(event.target);
    const onOut = (event) => {
      const to = event.relatedTarget;
      const from = hoverTarget(event.target);
      if (from && to instanceof Element && from.contains(to)) return;
      paint(to);
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });
    // An overlay can open under a pointer that has not moved since it was clicked.
    document.addEventListener('pointerdown', onOver, { passive: true });

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
      document.removeEventListener('pointerdown', onOver);
      cancelAnimationFrame(frame);
    };
  }, [finePointer]);

  if (!finePointer) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" data-hovered="false" aria-hidden="true" />
    </>
  );
}

export function Spotlight() {
  return <div className="spotlight" aria-hidden="true" />;
}

export default CursorLayer;
