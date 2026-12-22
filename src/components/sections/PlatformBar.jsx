/**
 * One row of the Platform Expertise card. The legacy page hand-wrote ~50 lines of
 * nested inline `style=""` per row; the only value that genuinely has to be
 * computed at render time is the fill width, so that is the one inline style left.
 *
 * The percentage is already visible as text, so the bar itself is hidden from
 * assistive tech instead of duplicating the figure in an aria-label.
 */
export function PlatformBar({ name, level, className = '' }) {
  return (
    <div className={`mb-[1.2rem] last:mb-0 ${className}`.trim()}>
      <div className="mb-[0.45rem] flex items-baseline justify-between gap-3">
        <span className="text-body-sm font-medium text-ink">{name}</span>
        <span className="text-label-xs tabular-nums text-accent">{level}%</span>
      </div>
      <div
        aria-hidden="true"
        className="mt-[0.35rem] h-[2px] overflow-hidden bg-line-strong"
      >
        <div
          className="h-full bg-solid"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

export default PlatformBar;
