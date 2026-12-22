import { ArrowRight } from 'lucide-react';

/**
 * The "view all" tile that opens a gallery modal.
 *
 * The legacy version put an `<h3>` and a `<p>` inside the `<button>`, which HTML does
 * not allow (a button may only contain phrasing content). Both became spans; the real
 * heading lives inside the dialog this button opens. The `laos-count` badge carries
 * `aria-hidden` because the accessible name below already states the number.
 */
export function GalleryTrigger({ gallery, onOpen }) {
  const { previews, trigger, hint, count } = gallery;

  return (
    <button
      type="button"
      onClick={() => onOpen(gallery.id)}
      aria-label={`${trigger} — open gallery of ${count} items`}
      className="group panel flex w-full cursor-pointer items-center gap-[clamp(0.75rem,2vw,1.4rem)] p-[clamp(0.85rem,1.8vw,1.1rem)_clamp(0.85rem,1.8vw,1.4rem)] text-left font-[inherit] text-ink transition-[border-color,transform] duration-[250ms] ease-editorial hover:-translate-y-[3px] hover:border-accent max-[480px]:items-start"
    >
      <span
        aria-hidden="true"
        className="[--thumb:clamp(38px,11vw,56px)] flex shrink-0"
      >
        {previews.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            width={320}
            height={320}
            loading="lazy"
            decoding="async"
            className={`h-[var(--thumb)] w-[var(--thumb)] rounded-tile border-2 border-page object-cover ${
              index === 0 ? '' : 'ml-[calc(var(--thumb)/-4)]'
            }`}
          />
        ))}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block break-words text-body-lg font-semibold">
          {trigger}
          <span
            aria-hidden="true"
            className="ml-[0.4rem] inline-block rounded-pill bg-solid px-[9px] py-[2px] align-middle text-label-xs text-on-dark"
          >
            {count}
          </span>
        </span>
        <span className="mt-[0.2rem] block break-words text-small text-muted">
          {hint}
        </span>
      </span>

      <ArrowRight
        aria-hidden="true"
        className="shrink-0 text-accent max-[560px]:hidden"
        size={18}
      />
    </button>
  );
}

export default GalleryTrigger;
