import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { lightboxAria } from '../../data/site';

const BTN =
  'absolute flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full border border-line bg-[rgba(255,255,255,0.06)] text-ink transition-[background,border-color] duration-200 hover:border-accent hover:bg-[rgba(79,139,255,0.2)] max-[600px]:h-10 max-[600px]:w-10';

/**
 * Single lightbox shared by the content cards and all three galleries: `items` is
 * one flat list, so ←/→ walk straight across a gallery boundary and wrap at both
 * ends, exactly like the legacy `getZoomables()` sweep of the DOM did.
 */
export function Lightbox({ items, index, onClose, onStep }) {
  const open = index != null && items.length > 0;
  const boxRef = useRef(null);
  const item = open ? items[index] : null;

  useFocusTrap(boxRef, open);

  // Preload the neighbours so stepping feels instant, as the legacy page did by
  // having every full-resolution file already in the browser cache.
  useEffect(() => {
    if (!open) return undefined;
    const neighbours = [-1, 1].map((d) => items[(index + d + items.length) % items.length]);
    neighbours.forEach((neighbour) => {
      const img = new Image();
      img.src = neighbour.full;
    });
  }, [open, index, items]);

  const onBackdrop = (event) => {
    if (event.target === boxRef.current) onClose();
  };

  // The portal stays mounted and `AnimatePresence` owns the conditional child, so the
  // overlay fades out on close the way the legacy CSS transition did.
  return createPortal(
    <AnimatePresence>
      {item ? (
        <motion.div
          ref={boxRef}
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onBackdrop}
          className="fixed inset-0 z-[400] flex items-center justify-center bg-[rgba(5,8,15,0.92)] backdrop-blur-[8px]"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxAria.dialog}
        >
          <button type="button" onClick={onClose} aria-label={lightboxAria.close} className={`${BTN} top-[calc(1.2rem_+_var(--si-top))] right-[calc(1.2rem_+_var(--si-right))]`}>
            <X size={18} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label={lightboxAria.prev}
            className={`${BTN} top-1/2 left-[calc(1.2rem_+_var(--si-left))] -translate-y-1/2 max-[600px]:top-auto max-[600px]:bottom-[calc(1rem_+_var(--si-bottom))] max-[600px]:left-[calc(50%_-_48px)] max-[600px]:translate-y-0`}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <motion.img
            // Re-mount per item so each step replays the fade instead of morphing.
            key={item.slug}
            src={item.full}
            alt={item.alt}
            width={item.fullWidth}
            height={item.fullHeight}
            decoding="async"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="lb-frame m-auto w-auto max-w-[min(88vw,760px,calc(100vw_-_2rem))] object-contain rounded-[14px] border border-line shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
          />

          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label={lightboxAria.next}
            className={`${BTN} top-1/2 right-[calc(1.2rem_+_var(--si-right))] -translate-y-1/2 max-[600px]:top-auto max-[600px]:bottom-[calc(1rem_+_var(--si-bottom))] max-[600px]:right-[calc(50%_-_48px)] max-[600px]:translate-y-0`}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>

          {/* The image already carries `alt`, so the visible caption is decorative. */}
          <p
            aria-hidden="true"
            className="absolute bottom-[calc(1.2rem_+_var(--si-bottom))] left-1/2 max-w-[min(80vw,calc(100vw_-_6rem))] -translate-x-1/2 text-center text-[0.8rem] text-muted max-[600px]:bottom-[calc(4.5rem_+_var(--si-bottom))] max-[600px]:max-w-[calc(100vw_-_2rem)]"
          >
            {item.alt}
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

export default Lightbox;
