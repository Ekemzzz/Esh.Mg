import Enter from '../ui/Enter';
import SectionHeading from '../ui/SectionHeading';
import Container from '../ui/Container';
import TestimonialCard from './TestimonialCard';
import { testimonialsSection } from '../../data/site';
import { testimonials, testimonialsNote } from '../../data/testimonials';

/**
 * Three client quotes, worded exactly as they were sent.
 *
 * The layout is editorial rather than three equal panels: the longest and most
 * specific quote leads on its own line at the display ramp, and the other two sit
 * beneath it as a pair. Each is keyed to the engagement it describes by its attribution
 * line; the hand-off chip that used to point at a written case file went with that
 * section, and `TestimonialCard` still accepts the props if a dossier ever returns.
 */
export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="section-pad bg-band">
      <Container>
        <SectionHeading
          headingId="testimonials-heading"
          lead={testimonialsSection.titleLead}
          accent={testimonialsSection.titleAccent}
          tail={testimonialsSection.titleTail}
          sub={testimonialsSection.sub}
        />

        <div className="section-flow grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.6rem,3.5vw,3rem)] gap-y-[2.2rem] min-[768px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              {...testimonial}
              variant={index === 0 ? 'lead' : 'side'}
              delay={index * 0.06}
            />
          ))}
        </div>

        <Enter as="p" className="mt-[2.4rem] max-w-[62ch] text-small leading-[1.65] text-muted">
          {testimonialsNote}
        </Enter>
      </Container>
    </section>
  );
}

export default Testimonials;
