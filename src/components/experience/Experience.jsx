import { ExternalLink } from 'lucide-react';
import Container from '../ui/Container';
import Enter from '../ui/Enter';
import Engagement from './Engagement';
import { commissions, dated, experienceSection } from '../../data/experience.js';
import { galleries } from '../../data/galleries.js';

const { labels } = experienceSection;

/** The one archive the commissions were filed into, with the count the manifest reports. */
const designArchive = galleries.find((gallery) => gallery.id === commissions[0]?.archive);

/**
 * A single brief rather than a role. The CV does not date these and neither does the
 * record, so they get a register instead of bars — inventing a period to make them fit
 * the ruler would be the one thing that could make the ruler lie.
 */
function CommissionRow({ row }) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.4rem,3vw,2.6rem)] gap-y-[0.9rem] border-t border-line pt-[1.2rem] min-[768px]:grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)]">
      <p className="label-caps break-words text-muted">{labels.commissionsUndated}</p>
      <div className="min-w-0">
        {/* A plain h4: `Enter` only maps the tags these sections actually animate, and
            an unmapped `as` would silently render a div. */}
        <h4 className="display break-words text-display-5 text-ink">{row.name}</h4>
        <p className="label-caps mt-[0.4rem] break-words text-muted">
          {row.role}
          <span className="mx-[0.5rem] text-accent"> · </span>
          {row.platforms}
        </p>
        <ul className="mt-[0.7rem] grid gap-y-[0.4rem]">
          {row.deliverables.map((item) => (
            <li key={item} className="tick-item max-w-[58ch] text-body-sm leading-[1.6] text-muted">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/**
 * The experience timeline.
 *
 * The brief asks for five fields per engagement. They come out of the portfolio
 * record, which the case files and the work index already read from, so a duration
 * or an achievement cannot be stated differently in three places. Each row names the
 * kind of engagement it is and bars its own years against the shared track; the
 * scale, the legend and the section's explanatory copy are no longer printed, so the
 * rows are the section — the nav label and the region name are all the framing left.
 *
 * Every row also prints the line the CV uses for it, which is where the two documents
 * are known to differ: the CV merges two engagements into one 2025 line and omits
 * Syntetika entirely.
 */
export function Experience({ onOpenProject, onOpenGallery }) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-pad pt-[clamp(1.9rem,3.5vw,3rem)]"
    >
      <Container>
        {/* Nothing is printed here: the region still has to be named for a screen
            reader, and the rows below are h3s, so the outline still needs an h2. */}
        <h2 id="experience-heading" className="sr-only">
          Experience
        </h2>

        {/* No `section-flow`: that gap belongs between a heading and its content, and
            this section prints no heading. Services also ends flush, so the rows arrive
            as one more entry in that index rather than as a new block below it. */}
        <div>
          <p>
            <span className="eyebrow font-sans">{labels.datedLead}</span>
          </p>

          <ol className="mt-[1.9rem] grid gap-y-[2.5rem]">
            {dated.map((row) => (
              <li key={row.id} className="min-w-0">
                <Engagement row={row} onOpenProject={onOpenProject} />
              </li>
            ))}
          </ol>

          <div className="mt-[3.4rem]">
            <h3 className="text-display-4 break-words text-ink">{labels.commissions}</h3>
            <Enter as="p" className="mt-[0.9rem] max-w-[64ch] text-body-sm leading-[1.7] text-muted">
              {labels.commissionsLead}
            </Enter>
            <ul className="mt-[1.6rem] grid gap-y-[1.5rem]">
              {commissions.map((row) => (
                <CommissionRow key={row.id} row={row} />
              ))}
            </ul>
            {designArchive ? (
              <button
                type="button"
                onClick={() => onOpenGallery(designArchive.id)}
                className="chip mt-[1.6rem]"
              >
                <ExternalLink size={13} aria-hidden="true" />
                {labels.archive}
                <span className="text-muted">· {designArchive.count} files</span>
              </button>
            ) : null}
          </div>

          <p className="mt-[2.8rem] max-w-[70ch] border-t border-line pt-[1.2rem] text-small leading-[1.65] text-muted">
            {labels.footNote}
          </p>
        </div>
      </Container>
    </section>
  );
}

export default Experience;
