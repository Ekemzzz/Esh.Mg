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
    // Delegated: the legacy script grabbed a static NodeList at load, which only
    // worked because the DOM never changed. Gallery thumbs mount on demand.
    const onOver = (event) => apply(Boolean(hoverTarget(event.target)));
    const onOut = (event) => {
      const to = event.relatedTarget;
      const from = hoverTarget(event.target);
      if (from && to instanceof Element && from.contains(to)) return;
      apply(Boolean(hoverTarget(to)));
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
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
