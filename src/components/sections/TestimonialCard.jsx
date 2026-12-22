import Reveal from '../ui/Reveal';
import { testimonialMark, testimonialStars } from '../../data/testimonials';

/**
 * The three legacy `.tcard-avatar` gradients, now three flat tones from the
 * palette — the system uses one gradient at most (the photography scrim), so an
 * avatar is just a filled disc. Ivory on cocoa/umber, ink on sand.
 */
const AVATAR = {
  a: 'bg-solid text-on-dark',
  b: 'bg-accent text-on-dark',
  c: 'bg-sand text-ink',
};

/** One quote: star row, decorative mark, text, author row pinned to the base. */
export function TestimonialCard({ quote, name, role, initials, avatar }) {
  return (
    <Reveal
      as="article"
      className="panel flex min-w-0 flex-col p-[clamp(1.35rem,2.4vw,1.8rem)]"
    >
      <p
        className="text-brass mb-[0.9rem] text-[0.72rem] tracking-[2px]"
        role="img"
        aria-label={`Rated ${testimonialStars} out of ${testimonialStars} stars`}
      >
        {'★'.repeat(testimonialStars)}
      </p>

      <p
        aria-hidden="true"
        className="display text-sand text-[2.8rem] leading-none"
      >
        {testimonialMark}
      </p>

      <p className="text-muted mt-[0.3rem] mb-[1.4rem] flex-1 text-body-sm italic leading-[1.8]">
        {quote}
      </p>

      <div className="mt-auto flex min-w-0 items-center gap-3">
        <span
          aria-hidden="true"
          className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-pill text-small font-semibold ${AVATAR[avatar] || AVATAR.a}`}
        >
          {initials}
        </span>
        <div className="min-w-0">
          <p className="text-body-sm font-semibold text-ink">{name}</p>
          <p className="text-small text-muted break-words">{role}</p>
        </div>
      </div>
    </Reveal>
  );
}

export default TestimonialCard;
