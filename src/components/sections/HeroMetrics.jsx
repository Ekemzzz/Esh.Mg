import { Fragment } from 'react';
import CountUp from '../ui/CountUp';
import Reveal from '../ui/Reveal';
import { heroMetrics } from '../../data/site';

/**
 * The three headline numbers. They start at their final value in the markup (so
 * the figure is readable without JS and to assistive tech) and animate from zero
 * once scrolled into view — see hooks/useCountUp.
 */
export function HeroMetrics({ metrics = heroMetrics }) {
  return (
    <Reveal className="mt-12 flex flex-wrap items-start gap-[clamp(1.25rem,3vw,2.5rem)] max-[960px]:justify-center max-[600px]:mt-9 max-[600px]:grid max-[600px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[600px]:items-start max-[600px]:justify-items-center max-[600px]:gap-3 max-[600px]:text-center">
      {metrics.map((metric, index) => (
        <Fragment key={metric.label}>
          <div className="min-w-0">
            <p className="text-metric font-extrabold leading-[1.1] tracking-[-0.02em] text-accent">
              <CountUp target={metric.target} />
              <span className="ml-[0.15em] text-[0.42em] font-bold tracking-[0.02em]">
                {metric.suffix}
              </span>
            </p>
            <p className="text-metric-label mt-1 text-muted uppercase tracking-[0.1em] leading-[1.35] max-[600px]:tracking-[0.06em]">
              {metric.label}
            </p>
          </div>
          {index < metrics.length - 1 ? (
            <div
              aria-hidden="true"
              className="self-stretch w-px bg-line max-[600px]:hidden"
            />
          ) : null}
        </Fragment>
      ))}
    </Reveal>
  );
}

export default HeroMetrics;
