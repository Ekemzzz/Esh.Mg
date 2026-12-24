import SectionHeading from '../ui/SectionHeading';
import Container from '../ui/Container';
import TestimonialCard from './TestimonialCard';
import { testimonialsSection } from '../../data/site';
import { testimonials } from '../../data/testimonials';

/**
 * Two client quotes, worded exactly as they were sent.
 *
 * The pair is one quote to the left of the gutter and one to the right, both at the same
 * size on the same two-column track from 768px up, and they stack in reading order below
 * it. A quote used to lead on its own line at a wider ramp; that went with the third
 * quote, and equal columns are what the remaining two ask for — neither is a follow-up
 * to the other. Each is keyed to the engagement it describes by its attribution line;
 * the hand-off chip that used to point at a written case file went with that section,
 * and `TestimonialCard` still accepts the props if a dossier ever returns. Two framing
 * lines have since been deleted from the band: the one that used to close it, naming whose
 * words these were, went with the third quote, and the sentence under the heading went after
 * it — so the section now opens on the rule like the tiles and the numbers band above it.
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
        />

        <div className="section-flow grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.6rem,3.5vw,3rem)] gap-y-[2.2rem] min-[768px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              {...testimonial}
              delay={index * 0.06}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;
