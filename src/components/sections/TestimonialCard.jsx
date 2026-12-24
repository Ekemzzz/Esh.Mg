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
 * in the display serif at reading size, the author below it. Both quotes in the band
 * come through this single treatment. There used to be a `variant="lead"` — a wider
 * ramp, a mark column and a full measure for the quote given its own line — and it
 * went when the band became two columns of equal width, so neither quote outranks
 * the other and no second visual system is left to drift.
 *
 * The article stretches to its grid row and pins the attribution to the foot of the
 * column (`flex-col` → `flex-1` → `mt-auto`), the way the paired Experience rows do.
 * The two quotes differ by 57 characters, roughly a line and a half at this measure,
 * so unpinned the two authors would sit at different depths across the gutter.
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
  delay = 0,
}) {
  return (
    <Enter
      as="article"
      delay={delay}
      className="flex min-w-0 flex-col border-t border-line pt-[1.5rem]"
    >
      <div className="flex flex-1 flex-col gap-y-[1.1rem]">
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
            className="display block text-[2.4rem] leading-none text-accent"
          >
            {testimonialMark}
          </span>
        </div>

        <figure className="flex min-w-0 flex-1 flex-col">
          <blockquote className="display break-words text-display-5 italic leading-[1.5] text-ink">
            {quote}
          </blockquote>

          <figcaption className="mt-auto flex min-w-0 flex-wrap items-center gap-x-[0.85rem] gap-y-[0.6rem] pt-[1.2rem]">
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
