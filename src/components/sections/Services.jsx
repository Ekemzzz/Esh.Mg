import Container from '../ui/Container';
import Enter from '../ui/Enter';
import SectionHeading from '../ui/SectionHeading';
import ServiceGroup from './ServiceGroup';
import { serviceGroups, servicesSection } from '../../data/services';

/**
 * "Services I Offer." Set as a numbered index rather than a grid of
 * capability cards: five sections, each with a rule, a numeral, the discipline
 * stated in type alone and the roles it contains laid out as rows.
 *
 * The index closes with a single text link rather than another button — the page
 * already has three of those, and the brief asks for restraint.
 */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-pad">
      <Container>
        <SectionHeading
          headingId="services-heading"
          lead={servicesSection.titleLead}
          accent={servicesSection.titleAccent}
          tail={servicesSection.titleTail}
        />

        <div className="section-flow border-b border-line-strong">
          {serviceGroups.map((group, index) => (
            <ServiceGroup key={group.id} index={index + 1} {...group} />
          ))}
        </div>

        <Enter as="p" className="mt-[1.9rem] max-w-[54ch] text-body-sm text-muted">
          {servicesSection.footLead}{' '}
          <a href="#contact" className="text-accent no-underline underline-offset-4 hover:underline">
            {servicesSection.footLink}
          </a>
        </Enter>
      </Container>
    </section>
  );
}

export default Services;
