import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import ServiceGroup from './ServiceGroup';
import { serviceGroups, servicesSection } from '../../data/services';

/**
 * "Services I Offer." Set as a numbered index rather than a grid of
 * capability cards: four sections, each with a rule, a numeral, the discipline
 * stated in type alone and the roles it contains laid out as rows.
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
      </Container>
    </section>
  );
}

export default Services;
