import Reveal from '../ui/Reveal';

/**
 * One captioned gallery tile. Only the image is clickable, exactly like the legacy
 * event delegation on `.content-card img`, and wrapping it in a real button is what
 * makes the tile reachable by keyboard — the old card had no focusable target.
 */
export function ContentCard({ src, alt, caption, tag, width, height, onOpen, zoomIndex }) {
  return (
    <Reveal
      as="figure"
      data-hover="true"
      className="min-w-0 overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,transform] duration-[250ms] hover:-translate-y-1 hover:border-accent"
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
      <figcaption className="flex flex-wrap items-center gap-2 px-4 py-[0.85rem] text-[0.84rem] leading-[1.45] break-words text-muted">
        <span className="shrink-0 rounded-full bg-[rgba(79,139,255,0.1)] px-[9px] py-[3px] text-[0.65rem] font-bold uppercase tracking-[0.08em] text-accent">
          {tag}
        </span>
        {caption}
      </figcaption>
    </Reveal>
  );
}

export default ContentCard;
