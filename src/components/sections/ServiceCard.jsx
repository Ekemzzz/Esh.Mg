import Reveal from '../ui/Reveal';

/**
 * One service tile. `icon` is the lucide component imported from src/data/services.js.
 * The bottom rule is a child rather than `::after` so it can ride the same
 * `group` state the card already sets up.
 *
 * The pre-migration sheet styled `.service-card p`, which no card ever used, so its
 * bullet list rendered unstyled at normal leading; the list gets an explicit
 * treatment here.
 */
export function ServiceCard({ icon: Glyph, title, points }) {
  return (
    <Reveal
      data-hover="true"
      className="group panel lift relative min-w-0 overflow-hidden p-[clamp(1.5rem,2.6vw,2.25rem)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-accent opacity-0 transition-opacity duration-[450ms] ease-editorial group-hover:opacity-100"
      />
      <span className="mb-[1.35rem] flex h-[46px] w-[46px] items-center justify-center rounded-tile bg-surface-tint text-accent">
        <Glyph size={22} aria-hidden="true" />
      </span>
      <h3 className="text-title mb-[0.65rem] text-ink">{title}</h3>
      <ul className="list-disc break-words pl-5 text-body-sm leading-[1.75] text-muted">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </Reveal>
  );
}

export default ServiceCard;
