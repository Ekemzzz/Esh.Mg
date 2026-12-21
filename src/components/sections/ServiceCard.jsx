import Reveal from '../ui/Reveal';

/**
 * One service tile. `icon` is the lucide component imported from src/data/services.js.
 * The bottom gradient rail is a child rather than `::after` so it can ride the same
 * `group` state the card already sets up.
 *
 * The legacy sheet styled `.service-card p`, which no card ever used, so its bullet
 * list rendered unstyled at normal leading; the list gets an explicit treatment here.
 */
export function ServiceCard({ icon: Glyph, title, points }) {
  return (
    <Reveal
      data-hover="true"
      className="group relative min-w-0 overflow-hidden rounded-2xl border border-line bg-surface p-[clamp(1.35rem,2.4vw,2rem)] transition-[border-color,transform] duration-[250ms] hover:-translate-y-1 hover:border-accent"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-linear-to-r from-accent to-mint opacity-0 transition-opacity duration-[250ms] group-hover:opacity-100"
      />
      <span className="mb-[1.2rem] flex h-[50px] w-[50px] items-center justify-center rounded-xl bg-[rgba(79,139,255,0.12)] text-accent">
        <Glyph size={22} aria-hidden="true" />
      </span>
      <h3 className="text-card-title mb-[0.6rem] font-bold">{title}</h3>
      <ul className="list-disc break-words pl-5 text-[0.98rem] leading-[1.75] text-muted">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </Reveal>
  );
}

export default ServiceCard;
