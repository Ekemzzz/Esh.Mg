import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';

const CLOSE =
  'relative flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-[rgba(255,255,255,0.06)] text-ink transition-[background,border-color] duration-200 hover:border-accent hover:bg-[rgba(79,139,255,0.2)] max-[600px]:h-10 max-[600px]:w-10';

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
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onBackdrop}
          className="shell-pad fixed inset-0 z-[300] overflow-y-auto overscroll-contain bg-[rgba(5,8,15,0.94)] pt-[1.5rem] pb-12 backdrop-blur-[10px] [-webkit-overflow-scrolling:touch] max-[767px]:pt-[calc(1.25rem_+_var(--si-top))] max-[767px]:pb-8"
          role="dialog"
          aria-modal="true"
          aria-label={gallery.heading}
        >
          <div className="sticky top-0 z-[2] mx-auto mb-[1.4rem] flex max-w-[1200px] items-center justify-between gap-4 bg-[rgba(5,8,15,0.94)] pt-[calc(0.5rem_+_var(--si-top))] pb-[calc(0.5rem_+_var(--si-top))] max-[480px]:items-start max-[480px]:gap-3">
            <h3 className="min-w-0 flex-1 pr-2 text-[1.15rem] font-bold leading-[1.35] [overflow-wrap:anywhere] max-[480px]:pt-[0.4rem] max-[480px]:pr-0 max-[480px]:text-base">
              {gallery.heading}
              <span aria-hidden="true" className="ml-[0.4rem] inline-block rounded-full bg-mint px-[9px] py-[2px] align-middle text-[0.7rem] font-black text-bg">
                {gallery.count}
              </span>
            </h3>
            <button type="button" onClick={onClose} aria-label={gallery.closeLabel} className={CLOSE}>
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="mx-auto mt-[1.4rem] grid max-w-[1200px] grid-cols-[repeat(auto-fill,minmax(min(100%,clamp(110px,11vw,140px)),1fr))] gap-[clamp(0.45rem,1.4vw,0.7rem)]">
            {gallery.items.map((item) => (
              <button
                type="button"
                key={item.slug}
                onClick={() => onZoom(item.zoomIndex)}
                aria-label={`Enlarge: ${item.alt}`}
                className="block aspect-square w-full cursor-pointer overflow-hidden rounded-[10px] border border-line bg-transparent p-0 transition-[transform,border-color] duration-200 hover:scale-105 hover:border-accent"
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
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

export default GalleryModal;
