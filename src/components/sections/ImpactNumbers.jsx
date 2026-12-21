import Reveal from '../ui/Reveal';
import CountUp from '../ui/CountUp';
import SectionHeading from '../ui/SectionHeading';
import { impactSection } from '../../data/site';
import { impactStats } from '../../data/stats';

/** Legacy `.impact-num.blue/.green/.pink`. */
const TONE = {
  accent: 'text-accent',
  mint: 'text-mint',
  rose: 'text-rose',
};

/**
 * "Numbers behind the results" — six count-up cards on the deepest background.
 * Cards 2-5 rendered their suffix at a fixed 1.4rem inline; `suffixSize` carries
 * that through instead of an inline style.
 */
export function ImpactNumbers() {
  return (
    <section aria-labelledby="impact-heading" className="section-pad bg-bg3">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          headingId="impact-heading"
          lead={impactSection.titleLead}
          accent={impactSection.titleAccent}
          tail={impactSection.titleTail}
        />

        <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] gap-[clamp(0.75rem,1.8vw,1.2rem)] min-[561px]:grid-cols-[repeat(3,minmax(0,1fr))] min-[1200px]:grid-cols-[repeat(6,minmax(0,1fr))] max-[560px]:grid-cols-2 max-[560px]:gap-3">
          {impactStats.map((stat) => (
            <Reveal
              as="div"
              key={stat.label}
              className="min-w-0 rounded-[14px] border border-line bg-surface p-[clamp(1.2rem,2.4vw,1.8rem)_clamp(0.8rem,1.6vw,1.4rem)] text-center transition-colors duration-200 hover:border-mint max-[560px]:p-[1.2rem_0.8rem]"
            >
              <p className={`text-impact mb-[0.3rem] leading-none font-extrabold max-[560px]:text-[1.8rem] ${TONE[stat.tone]}`}>
                <CountUp target={stat.target} />
                {stat.suffix ? (
                  <span className={stat.suffixSize === 'small' ? 'text-[1.4rem]' : undefined}>
                    {stat.suffix}
                  </span>
                ) : null}
              </p>
              <p className="text-label text-muted tracking-[0.06em] break-words">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ImpactNumbers;
