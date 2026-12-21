import Reveal from '../ui/Reveal';
import Pill from '../ui/Pill';
import SectionHeading from '../ui/SectionHeading';
import InfoRow from './InfoRow';
import PlatformBar from './PlatformBar';
import { about, aboutPills, platforms } from '../../data/site';
import { richText } from '../../utils/richText';

/** Bio, skill pills, the four info rows and the platform-proficiency card. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-pad bg-bg2">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          headingId="about-heading"
          lead={about.titleLead}
          accent={about.titleAccent}
          tail={about.titleTail}
        />

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-stretch gap-[clamp(2rem,4.5vw,5rem)] max-[960px]:grid-cols-1 max-[960px]:gap-10 max-[767px]:mt-8 max-[767px]:gap-7">
          <Reveal className="min-w-0">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-muted mb-4 text-[0.97rem] font-medium leading-[1.9] [&_strong]:text-ink"
              >
                {richText(paragraph)}
              </p>
            ))}

            <div className="mt-[1.4rem] flex flex-wrap gap-2 max-[767px]:grid max-[767px]:grid-cols-2 max-[767px]:[&>span:last-child]:col-span-2">
              {aboutPills.map((skill) => (
                <Pill key={skill}>{skill}</Pill>
              ))}
            </div>
          </Reveal>

          <Reveal className="flex min-w-0 flex-col gap-4 [&>div:last-child]:flex-1">
            {about.facts.map((fact) => (
              <InfoRow key={fact.label} {...fact} />
            ))}

            <div className="rounded-xl border border-line bg-surface p-[1.2rem_1.4rem]">
              <p className="mb-4 text-[0.78rem] uppercase tracking-[0.08em] text-muted">
                {about.platformTitle}
              </p>
              <div className="mt-2">
                {platforms.map((platform) => (
                  <PlatformBar key={platform.name} {...platform} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
