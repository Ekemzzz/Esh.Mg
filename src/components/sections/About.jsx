import Container from '../ui/Container';
import Enter from '../ui/Enter';
import SectionHeading from '../ui/SectionHeading';
import InfoRow from './InfoRow';
import PlatformBar from './PlatformBar';
import { about, platforms } from '../../data/site';
import { profile } from '../../data/galleries';
import { richText } from '../../utils/richText';

/** Two-digit numerals, so 7 rows and 5 categories both read as an index. */
const pad = (n) => String(n).padStart(2, '0');

/**
 * The About feature, set as a magazine opener rather than a bio beside a card
 * column: the name as the headline, a portrait plate matted in a second hairline
 * down the left, and the biography plus a numbered index of disciplines on the
 * right. Facts and platform proficiency are ruled lists, not panels.
 *
 * Type only. Colour comes from the roles in tokens.css, and the section's ground
 * is the tonal band so the paper-white plate reads as a print laid on a desk.
 *
 * Entrances are Framer Motion (`ui/Enter`), staggered inside each block rather
 * than across the whole section, so nothing waits on an element that is still
 * off screen.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-pad bg-band">
      <Container>
        <SectionHeading
          headingId="about-heading"
          lead={about.titleLead}
          accent={about.titleAccent}
          tail={about.titleTail}
        />

        <div className="section-flow grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] items-start gap-[clamp(2.5rem,5vw,5.5rem)] max-[960px]:grid-cols-[minmax(0,1fr)] max-[960px]:gap-[3rem]">
          {/* ── The plate and the ledger ───────────────────────────────── */}
          <div className="grid min-w-0 gap-[2.25rem] max-[960px]:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] max-[960px]:items-start max-[960px]:gap-[1.75rem] max-[620px]:grid-cols-[minmax(0,1fr)]">
            <Enter as="figure" amount={0.2} className="min-w-0">
              <div className="plate">
                <img
                  src={profile.webp}
                  alt={profile.alt}
                  width={profile.width}
                  height={profile.height}
                  loading="lazy"
                  decoding="async"
                  className="relative block h-auto w-full"
                />
              </div>
              <figcaption className="label-caps mt-[1.5rem] text-muted">
                {about.caption}
              </figcaption>
            </Enter>

            <Enter delay={0.08} className="min-w-0">
              <h3 className="eyebrow font-sans">{about.factsTitle}</h3>
              {/* The ledger as one entrance: `dl > div` is the only grouping HTML
                  allows around a dt/dd pair, so there is nothing to stagger. */}
              <dl className="mt-[0.9rem] border-t border-line">
                {about.facts.map((fact) => (
                  <InfoRow key={fact.label} {...fact} />
                ))}
              </dl>
            </Enter>

            <Enter delay={0.16} className="min-w-0 max-[960px]:col-span-2">
              <h3 className="eyebrow font-sans">{about.platformTitle}</h3>
              <div className="mt-[1.2rem]">
                {platforms.map((platform) => (
                  <PlatformBar key={platform.name} {...platform} />
                ))}
              </div>
            </Enter>
          </div>

          {/* ── Standfirst, biography, the index of disciplines ─────────── */}
          <div className="min-w-0">
            <Enter className="border-t border-line-strong pt-[1.5rem]">
              <p className="display text-display-4 text-ink">{about.role}</p>
            </Enter>

            <Enter className="mt-[1.9rem]">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'mb-[1.3rem] text-body-lg text-ink [&>strong]:text-ink'
                      : 'body-copy mb-[1.15rem] [&>strong]:text-ink'
                  }
                >
                  {richText(paragraph)}
                </p>
              ))}
            </Enter>

            <div className="mt-[clamp(2rem,3.5vw,3rem)]">
              <Enter as="h3" className="eyebrow font-sans">
                {about.experienceTitle}
              </Enter>

              {/* Seven disciplines as a numbered index, not a wall of skill pills. The
                  odd row out closes full-width, so no empty cell sits beside it. */}
              <ul className="mt-[1.1rem] grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-[clamp(1.5rem,3vw,2.75rem)] max-[620px]:grid-cols-[minmax(0,1fr)]">
                {about.experience.map((item, index) => (
                  <Enter
                    key={item.title}
                    as="li"
                    delay={index * 0.06}
                    amount={0.8}
                    className={`experience-row min-w-0 border-t border-line py-[1.05rem] ${
                      index === about.experience.length - 1 ? 'col-span-full' : ''
                    }`.trim()}
                  >
                    <span className="index-numeral text-[1.15rem]">{pad(index + 1)}</span>
                    <h4 className="mt-[0.45rem] text-body-lg text-ink">{item.title}</h4>
                    <p className="mt-[0.35rem] max-w-[46ch] text-body-sm text-muted">
                      {item.note}
                    </p>
                  </Enter>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;
