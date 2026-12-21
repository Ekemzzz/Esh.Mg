import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import ChannelLink from './ChannelLink';
import ContactForm from './ContactForm';
import { contactSection } from '../../data/site';
import { channels } from '../../data/links';

/**
 * Intro copy + the six channel links the legacy page carried, now paired with a
 * second column holding the new mailto form. `.contact-grid` was `align-items:
 * stretch`, so both columns keep the same height.
 */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-pad">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          headingId="contact-heading"
          lead={contactSection.titleLead}
          accent={contactSection.titleAccent}
          tail={contactSection.titleTail}
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-[1.75rem] min-[768px]:gap-[2.5rem] min-[992px]:grid-cols-[repeat(2,minmax(0,1fr))] min-[992px]:gap-[4.5rem]">
          <Reveal as="div" className="flex min-w-0 flex-col">
            {contactSection.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-muted mb-[1.4rem] text-[0.98rem] leading-[1.85]">
                {paragraph}
              </p>
            ))}

            <div className="flex flex-col flex-wrap gap-[0.85rem] min-[768px]:flex-row min-[768px]:content-start">
              {channels.map((channel) => (
                <ChannelLink key={channel.label} {...channel} />
              ))}
            </div>
          </Reveal>

          <Reveal as="div" className="flex min-w-0">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
