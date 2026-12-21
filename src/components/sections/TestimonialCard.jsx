import Reveal from '../ui/Reveal';
import { testimonialMark, testimonialStars } from '../../data/testimonials';

/** The three legacy `.tcard-avatar` gradients, keyed by the `avatar` field. */
const AVATAR = {
  a: 'bg-[linear-gradient(135deg,var(--color-accent),var(--color-violet))]',
  b: 'bg-[linear-gradient(135deg,var(--color-mint),var(--color-accent))]',
  c: 'bg-[linear-gradient(135deg,var(--color-rose),var(--color-violet))]',
};

/** One quote: star row, decorative mark, text, author row pinned to the base. */
export function TestimonialCard({ quote, name, role, initials, avatar }) {
  return (
    <Reveal
      as="article"
      className="flex min-w-0 flex-col rounded-2xl border border-line bg-surface p-[clamp(1.35rem,2.4vw,1.8rem)]"
    >
      <p
        className="text-star mb-[0.9rem] text-[0.72rem] tracking-[2px]"
        role="img"
        aria-label={`Rated ${testimonialStars} out of ${testimonialStars} stars`}
      >
        {'★'.repeat(testimonialStars)}
      </p>

      <p
        aria-hidden="true"
        className="text-accent text-[2.8rem] leading-none opacity-30"
      >
        {testimonialMark}
      </p>

      <p className="text-muted mt-[0.3rem] mb-[1.4rem] flex-1 text-[0.9rem] italic leading-[1.8]">
        {quote}
      </p>

      <div className="mt-auto flex min-w-0 items-center gap-3">
        <span
          aria-hidden="true"
          className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full text-[0.8rem] font-extrabold text-white ${AVATAR[avatar] || AVATAR.a}`}
        >
          {initials}
        </span>
        <div className="min-w-0">
          <p className="text-[0.88rem] font-bold">{name}</p>
          <p className="text-[0.73rem] text-muted break-words">{role}</p>
        </div>
      </div>
    </Reveal>
  );
}

export default TestimonialCard;
