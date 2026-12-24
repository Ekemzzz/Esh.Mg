import Enter from '../ui/Enter';
import { testimonialMark, testimonialStars } from '../../data/testimonials';

/**
 * The three legacy `.tcard-avatar` gradients, now three flat tones from the
 * palette — the system uses one gradient at most (the photography scrim), so an
 * avatar is just a filled disc. Ivory on cocoa/umber, ink on sand. `c` is unused while
 * the band holds two quotes, and stays so a returning third keeps its own disc.
 */
const AVATAR = {
  a: 'bg-solid text-on-dark',
  b: 'bg-accent text-on-dark',
  c: 'bg-sand text-ink',
};

/**
 * One quote, set as editorial text rather than a card: a rule above, the quotation
 * in the display serif at reading size, the author below it. `variant="lead"` is the
 * only one given a bigger ramp and a full measure, so the grid can put one quote on
 * its own line without a second visual system.
 *
 * The star row keeps its `role="img"` label — the marks are decoration, the rating is
 * the thing a screen reader is told.
 *
 * `caseHref`/`caseLabel` are optional and nothing passes them today: the written-case
 * section was deleted from the page, and the chip stays as the guard that would light
 * up again if a dossier ever did.
 */
export function TestimonialCard({
  quote,
  name,
  role,
  initials,
  avatar,
  caseHref,
  caseLabel,
  variant = 'side',
  delay = 0,
}) {
  const lead = variant === 'lead';

  return (
    <Enter
      as="article"
      delay={delay}
      className={`min-w-0 border-t border-line pt-[1.5rem]${lead ? ' min-[768px]:col-span-2' : ''}`}
    >
      <div className={`grid gap-x-[clamp(1.4rem,3vw,2.6rem)] gap-y-[1.1rem] ${lead ? 'min-[768px]:grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)]' : ''}`.trim()}>
        <div className="min-w-0">
          <p
            className="text-brass mb-[0.85rem] text-[0.72rem] tracking-[2px]"
            role="img"
            aria-label={`Rated ${testimonialStars} out of ${testimonialStars} stars`}
          >
            {'★'.repeat(testimonialStars)}
          </p>
          <span
            aria-hidden="true"
            className={`display block leading-none text-accent ${lead ? 'text-[3.4rem]' : 'text-[2.4rem]'}`}
          >
            {testimonialMark}
          </span>
        </div>

        <figure className="min-w-0">
          <blockquote
            className={`display break-words italic text-ink ${
              lead
                ? 'max-w-[46ch] text-display-4 leading-[1.42]'
                : 'text-display-5 leading-[1.5]'
            }`}
          >
            {quote}
          </blockquote>

          <figcaption className="mt-[1.2rem] flex min-w-0 flex-wrap items-center gap-x-[0.85rem] gap-y-[0.6rem]">
            <span
              aria-hidden="true"
              className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-pill text-small font-semibold ${AVATAR[avatar] || AVATAR.a}`}
            >
              {initials}
            </span>
            <span className="min-w-0">
              <span className="block text-body-sm font-semibold break-words text-ink">{name}</span>
              <span className="label-caps block break-words text-muted">{role}</span>
            </span>
            {caseHref ? (
              <a href={caseHref} className="chip ml-auto shrink-0">
                {caseLabel}
              </a>
            ) : null}
          </figcaption>
        </figure>
      </div>
    </Enter>
  );
}

export default TestimonialCard;
