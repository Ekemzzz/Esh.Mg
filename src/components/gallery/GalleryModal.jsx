import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { DUR, EASE, NUDGE } from '../../utils/motion';

/**
 * A single gallery overlay. It only exists while `gallery` is set, so none of the
 * 105 thumbs are in the DOM until a visitor asks — the same saving the legacy
 * `<template>` gave, plus a real focus trap and `aria-modal`.
 *
 * `suspended` hands the trap over to the lightbox when that opens on top; the
 * legacy page had no trap, so nothing had to yield.
 */
export function GalleryModal({ gallery, onClose, onZoom, suspended = false }) {
  const open = Boolean(gallery);
  const ref = useRef(null);
  useLockBodyScroll(open);
  useFocusTrap(ref, open && !suspended);

  // The legacy handler reset the scroll position on every open.
  useEffect(() => {
    if (open && ref.current) ref.current.scrollTop = 0;
  }, [open, gallery?.id]);

  const onBackdrop = (event) => {
    if (event.target === ref.current) onClose();
  };

  // `AnimatePresence` owns the conditional child so the overlay fades out on close;
  // while no gallery is open nothing below mounts, which is the 105-image saving.
  return createPortal(
    <AnimatePresence>
      {gallery ? (
        <motion.div
          ref={ref}
          key={gallery.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          /* Out faster than in: a dismissed overlay has already been understood. */
          exit={{ opacity: 0, transition: { duration: DUR.swap, ease: EASE } }}
          transition={{ duration: DUR.enter, ease: EASE }}
          onClick={onBackdrop}
          className="shell-pad fixed inset-0 z-[300] overflow-y-auto overscroll-contain bg-scrim pt-[1.5rem] pb-12 backdrop-blur-[10px] [-webkit-overflow-scrolling:touch] max-[767px]:pt-[calc(1.25rem_+_var(--si-top))] max-[767px]:pb-8"
          data-surface="dark"
          role="dialog"
          aria-modal="true"
          aria-label={gallery.heading}
        >
          <div className="sticky top-0 z-[2] mx-auto mb-[1.4rem] flex max-w-shell items-center justify-between gap-4 bg-scrim pt-[calc(0.5rem_+_var(--si-top))] pb-[calc(0.5rem_+_var(--si-top))] max-[480px]:items-start max-[480px]:gap-3">
            <h3 className="text-title min-w-0 flex-1 pr-2 [overflow-wrap:anywhere] max-[480px]:pt-[0.4rem] max-[480px]:pr-0 max-[480px]:text-body-lg">
              {gallery.heading}
              <span aria-hidden="true" className="ml-[0.4rem] inline-block rounded-pill bg-sand px-[9px] py-[2px] align-middle text-label-xs text-ink">
                {gallery.count}
              </span>
            </h3>
            <button type="button" onClick={onClose} aria-label={gallery.closeLabel} className="icon-btn relative shrink-0">
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* The plates come up 10px behind the scrim, once, as one block. Not one per
              tile: a wall of thirty thumbnails staggered individually is a light show,
              and the images arrive as they decode anyway. */}
          <motion.div
            variants={NUDGE}
            initial="hidden"
            animate="shown"
            className="mx-auto mt-[1.4rem] grid max-w-shell grid-cols-[repeat(auto-fill,minmax(min(100%,clamp(110px,11vw,140px)),1fr))] gap-[clamp(0.45rem,1.4vw,0.7rem)]"
          >
            {gallery.items.map((item) => (
              <button
                type="button"
                key={item.slug}
                onClick={() => onZoom(item.zoomIndex)}
                aria-label={`Enlarge: ${item.alt}`}
                className="block aspect-square w-full cursor-pointer overflow-hidden rounded-tile border border-line bg-transparent p-0 transition-[transform,border-color] duration-200 ease-editorial hover:scale-105 hover:border-accent"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover"
                />
              </button>
            ))}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

export default GalleryModal;
