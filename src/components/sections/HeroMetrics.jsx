import { Fragment } from 'react';
import CountUp from '../ui/CountUp';
import { heroMetrics } from '../../data/site';

/**
 * The three headline figures, set as the hero's bottom rail behind a hairline.
 * They keep their final value in the markup — so the number is readable without
 * JS and to assistive tech — and count up once mounted, see hooks/useCountUp.
 *
 * Presentational on purpose: the entrance and the stagger belong to Hero, which
 * owns the first screen's timing.
 */
export function HeroMetrics({ metrics = heroMetrics }) {
  return (
    <div className="flex flex-wrap items-start gap-x-[clamp(1.25rem,3vw,2.5rem)] gap-y-4 max-[600px]:grid max-[600px]:grid-cols-[repeat(3,minmax(0,1fr))] max-[600px]:items-start max-[600px]:gap-3">
      {metrics.map((metric, index) => (
        <Fragment key={metric.label}>
          <div className="min-w-0">
            <p className="display text-metric-sm text-on-dark">
              <CountUp target={metric.target} />
              <span className="ml-[0.12em] text-[0.42em] tracking-[0.01em] text-sand">
                {metric.suffix}
              </span>
            </p>
            <p className="label-caps mt-[0.45rem] break-words text-sand max-[600px]:text-label-xs">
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
    </div>
  );
}

export default HeroMetrics;
