import { EnterGroup, EnterItem } from '../ui/Enter';
import CountUp from '../ui/CountUp';
import SectionHeading from '../ui/SectionHeading';
import Container from '../ui/Container';
import { impactSection } from '../../data/site';
import { impactStats } from '../../data/stats';

/**
 * Legacy `.impact-num.blue/.green/.pink`. On the dark band the three become the
 * light type ramp itself — emphasis, full ivory, secondary — and every colour
 * resolves through the `data-surface="dark"` role remap in base.css.
 */
const TONE = {
  accent: 'text-accent',
  mint: 'text-on-dark',
  rose: 'text-muted',
};

/**
 * "Numbers behind the results" — six count-up cards on the deepest background.
 * Cards 2-5 rendered their suffix at a fixed 1.4rem inline; `suffixSize` carries
 * that through instead of an inline style.
 *
 * The strip is one screen tall and reads as a single sentence, so it enters as a
 * group: one trigger, six numbers landing 70ms apart, and the count-up inside each
 * panel starting as its panel arrives.
 */
export function ImpactNumbers() {
  return (
    <section aria-labelledby="impact-heading" data-surface="dark" className="section-pad bg-solid">
      <Container>
        <SectionHeading
          headingId="impact-heading"
          lead={impactSection.titleLead}
          accent={impactSection.titleAccent}
          tail={impactSection.titleTail}
        />

        <EnterGroup
          as="div"
          step={0.07}
          className="section-flow grid grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] gap-[clamp(0.75rem,1.8vw,1.2rem)] min-[561px]:grid-cols-[repeat(3,minmax(0,1fr))] min-[1200px]:grid-cols-[repeat(6,minmax(0,1fr))] max-[560px]:grid-cols-2 max-[560px]:gap-3"
        >
          {impactStats.map((stat) => (
            <EnterItem
              as="div"
              key={stat.label}
              className="panel min-w-0 p-[clamp(1.2rem,2.4vw,1.8rem)_clamp(0.8rem,1.6vw,1.4rem)] text-center transition-colors duration-200 ease-editorial hover:border-accent max-[560px]:p-[1.2rem_0.8rem]"
            >
              <p className={`display text-metric mb-[0.3rem] ${TONE[stat.tone]}`}>
                <CountUp target={stat.target} />
                {stat.suffix ? (
                  <span className={stat.suffixSize === 'small' ? 'text-[1.4rem]' : undefined}>
                    {stat.suffix}
                  </span>
                ) : null}
              </p>
              <p className="text-small text-muted break-words">{stat.label}</p>
            </EnterItem>
          ))}
        </EnterGroup>
      </Container>
    </section>
  );
}

export default ImpactNumbers;
