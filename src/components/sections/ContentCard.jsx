import Reveal from '../ui/Reveal';

/**
 * One captioned gallery tile. Only the image is clickable, exactly like the
 * pre-migration event delegation on `.content-card img`, and wrapping it in a real
 * button is what makes the tile reachable by keyboard — the old card had no
 * focusable target.
 */
export function ContentCard({ src, alt, caption, tag, width, height, onOpen, zoomIndex }) {
  return (
    <Reveal
      as="figure"
      data-hover="true"
      className="panel lift min-w-0 overflow-hidden"
    >
      <button
        type="button"
        onClick={() => onOpen(zoomIndex)}
        aria-label={`Enlarge image: ${alt}`}
        className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="block aspect-square w-full object-cover"
        />
      </button>
      <figcaption className="flex flex-wrap items-center gap-2 px-[1.1rem] py-[0.95rem] text-body-sm leading-[1.5] break-words text-muted">
        <span className="shrink-0 rounded-field border border-line bg-paper px-[9px] py-[3px] text-label-xs uppercase text-accent">
          {tag}
        </span>
        {caption}
      </figcaption>
    </Reveal>
  );
}

export default ContentCard;
