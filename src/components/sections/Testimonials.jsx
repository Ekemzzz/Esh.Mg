import SectionHeading from '../ui/SectionHeading';
import TestimonialCard from './TestimonialCard';
import { testimonialsSection } from '../../data/site';
import { testimonials } from '../../data/testimonials';

/** Three client quotes on the mid background. */
export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="section-pad bg-bg2">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          headingId="testimonials-heading"
          lead={testimonialsSection.titleLead}
          accent={testimonialsSection.titleAccent}
          tail={testimonialsSection.titleTail}
        />

        <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-[clamp(1rem,2.2vw,1.4rem)] max-[767px]:mt-8 max-[767px]:gap-[1.75rem]">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
