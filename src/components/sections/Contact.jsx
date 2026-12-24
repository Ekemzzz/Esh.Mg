import Container from '../ui/Container';
import Enter from '../ui/Enter';
import SectionHeading from '../ui/SectionHeading';
import ChannelLink from './ChannelLink';
import ContactForm from './ContactForm';
import { contactSection, hireFacts } from '../../data/contact';
import { contactChannels } from '../../data/links';

/**
 * Hire Me.
 *
 * The section owes a visitor two different answers, so it is built in two columns: *how do
 * I reach you* (four ruled channels, each printing the address itself) and *what do I need to
 * tell you* (the form, which writes the email so the brief arrives readable). The headline and
 * the sentence under it are the brief's own words.
 *
 * It sits on the band rather than the page so the sheet the form is written on — opaque paper,
 * hairline-ruled — is the brightest thing at the bottom of the page. Nothing here is animated
 * on the form itself; the left column rises once, then stays.
 */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-pad bg-band">
      <Container>
        <SectionHeading
          headingId="contact-heading"
          lead={contactSection.titleLead}
          accent={contactSection.titleAccent}
          tail={contactSection.titleTail}
          sub={contactSection.sub}
        />

        <div className="section-flow grid grid-cols-[minmax(0,1fr)] items-start gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-[3rem] min-[992px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          {/* ── The ways in ─────────────────────────────────────────────────── */}
          {/* The eyebrow that headed this column is gone, so the list starts the column flush with
              the brief beside it — the gap the heading used to occupy is `section-flow`'s alone. */}
          <div className="min-w-0">
            <Enter as="ul" className="border-b border-line">
              {contactChannels.map((channel) => (
                <ChannelLink key={channel.id} {...channel} />
              ))}
            </Enter>
            {/* The line under the rows and the numbered *What happens next* list went out on
                instruction: the channels and the ledger are the whole column now. The reply-time
                promise the second step carried survives in that ledger (`Response`), the rest does not. */}

            <dl className="mt-[2.8rem] border-t border-line">
              {hireFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-wrap items-baseline justify-between gap-x-[1.2rem] gap-y-[0.15rem] border-b border-line py-[0.6rem]"
                >
                  <dt className="label-caps shrink-0 text-muted">{fact.label}</dt>
                  <dd className="min-w-0 break-words text-body-sm text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* ── The brief ───────────────────────────────────────────────────── */}
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}

export default Contact;
