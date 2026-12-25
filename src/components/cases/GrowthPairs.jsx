import Enter from '../ui/Enter';

/**
 * The before-and-after comparison, and the only place the reported growth figures
 * are drawn as a shape.
 *
 * Each row is indexed to 100 at the point I joined, so a reported 90% growth reads
 * as 100 → 190. That is arithmetic on the figure the engagement published, not a
 * member count: the absolute baseline was never recorded, so inventing one would
 * turn a reported percentage into a fabricated number. The rule carries that
 * honestly — the muted segment is where the community already was, the solid
 * segment is the change that was reported, and the tick is the handover point.
 */
export function GrowthPairs({ items, className = '' }) {
  const ceiling = Math.max(...items.map((item) => item.to), 100);
  const at = (value) => `${Math.round((value / ceiling) * 100)}%`;

  return (
    <ul className={`grid gap-y-[1.15rem] ${className}`.trim()}>
      {items.map((item, index) => (
        <Enter
          as="li"
          key={item.id}
          delay={index * 0.05}
          y={10}
          amount={0.3}
          className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-[1rem] gap-y-[0.5rem] min-[620px]:grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)_auto]"
        >
          <span className="label-caps min-w-0 break-words text-muted">{item.name}</span>

          <span className="relative col-span-full block h-[3px] w-full bg-line-strong min-[620px]:col-span-1 min-[620px]:self-center">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 bg-solid"
              style={{ left: at(100), right: `${100 - Math.round((item.to / ceiling) * 100)}%` }}
            />
            <span
              aria-hidden="true"
              className="absolute -top-[4px] h-[11px] w-[1px] bg-ink"
              style={{ left: at(100) }}
            />
          </span>

          <span className="display justify-self-end whitespace-nowrap text-metric-sm text-ink">
            {item.from}
            <span className="text-muted"> → </span>
            {item.to}
            <span className="label-caps ml-[0.55rem] text-accent">+{item.as}</span>
          </span>
        </Enter>
      ))}
    </ul>
  );
}

export default GrowthPairs;
