import SectionHeading from '../ui/SectionHeading';
import ServiceCard from './ServiceCard';
import { services, servicesSection } from '../../data/services';

/** Eight capability cards, three auto-fill columns from 1180px up. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-pad">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          headingId="services-heading"
          lead={servicesSection.titleLead}
          accent={servicesSection.titleAccent}
          tail={servicesSection.titleTail}
          sub={servicesSection.sub}
        />

        <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))] gap-[clamp(1rem,2.2vw,1.6rem)] min-[1180px]:grid-cols-[repeat(3,minmax(0,1fr))] min-[1180px]:gap-[1.8rem] max-[767px]:mt-8 max-[767px]:gap-7">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
