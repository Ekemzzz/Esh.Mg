import Enter from '../ui/Enter';

/**
 * The system's only chart: a ruled bar with the figure printed as type beside it.
 *
 * Deliberately not SVG or a canvas — the value is text, so a screen reader, a
 * search index and a visitor with the stylesheet still loading all get the number
 * itself rather than a shape. The bar is decoration and is marked as such.
 *
 * Widths are inline styles because they are data. They are *not* animated: Framer
 * bakes `initial` into server markup, so animating a width from zero would hand a
 * visitor without script an empty chart.
 */
export function BarList({ items, max, className = '' }) {
  const ceiling = max || Math.max(...items.map((item) => item.value), 1);

  return (
    <ul className={`grid gap-y-[0.85rem] ${className}`.trim()}>
      {items.map((item, index) => (
        <Enter
          as="li"
          key={item.label}
          delay={index * 0.04}
          y={10}
          amount={0.3}
          className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-[1rem] gap-y-[0.45rem] min-[620px]:grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)_auto]"
        >
          <span className="label-caps min-w-0 break-words text-muted">{item.label}</span>
          <span className="relative col-span-full block h-[3px] w-full bg-line min-[620px]:col-span-1 min-[620px]:self-center">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 bg-solid"
              style={{ width: `${Math.max(2, Math.round((item.value / ceiling) * 100))}%` }}
            />
          </span>
          <span className="display justify-self-end whitespace-nowrap text-metric-sm text-ink">
            {item.display ?? item.value}
          </span>
        </Enter>
      ))}
    </ul>
  );
}

export default BarList;
