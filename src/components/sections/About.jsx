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
 * column, in three bands: the portrait plate beside the standfirst and the
 * biography, the ruled fact ledger beside platform proficiency, then the numbered
 * index of disciplines across the whole measure. No panels anywhere.
 *
 * The bands exist because the biography and the index are prose of unequal length.
 * Held inside the right column of a two-column grid, they ran ~800px past the
 * ledger and the bars, leaving a void at the foot of the section; and the index's
 * grid aligned its rules into rows, so every short entry sat beside a hole.
 *
 * The index therefore flows in columns rather than a grid — the numerals still
 * ascend, the block still ends level, and `break-inside-avoid` keeps an entry from
 * splitting across the gutter.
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

        {/* ── Band one: the plate | the standfirst and biography ────────── */}
        <div className="section-flow grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] items-start gap-[clamp(2.5rem,5vw,5.5rem)] max-[960px]:grid-cols-[minmax(0,1fr)] max-[960px]:gap-[3rem]">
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
          </div>
        </div>

        {/* ── Band two: the fact ledger | platform proficiency ──────────── */}
        <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-[clamp(2rem,4vw,3.5rem)] max-[760px]:grid-cols-[minmax(0,1fr)]">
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

          <Enter delay={0.16} className="min-w-0">
            <h3 className="eyebrow font-sans">{about.platformTitle}</h3>
            <div className="mt-[1.2rem]">
              {platforms.map((platform) => (
                <PlatformBar key={platform.name} {...platform} />
              ))}
            </div>
          </Enter>
        </div>

        {/* ── Band three: the numbered index, on the whole measure ──────── */}
        <div className="mt-[clamp(2.5rem,4vw,4rem)]">
          <Enter as="h3" className="eyebrow font-sans">
            {about.experienceTitle}
          </Enter>

          {/* Seven disciplines as a numbered index, not a wall of skill pills. */}
          <ul className="mt-[1.1rem] columns-2 gap-x-[clamp(1.5rem,3vw,2.75rem)] max-[620px]:columns-1">
            {about.experience.map((item, index) => (
              <Enter
                key={item.title}
                as="li"
                delay={index * 0.06}
                amount={0.8}
                className="experience-row break-inside-avoid border-t border-line py-[1.05rem]"
              >
                <span className="index-numeral text-[1.15rem]">{pad(index + 1)}</span>
                <h4 className="mt-[0.45rem] text-body-lg text-ink">{item.title}</h4>
                <p className="mt-[0.35rem] max-w-[65ch] text-body-sm text-muted">
                  {item.note}
                </p>
              </Enter>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export default About;
