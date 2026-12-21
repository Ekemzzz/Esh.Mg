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
      <div className="mb-[0.35rem] flex items-center justify-between">
        <span className="text-[0.85rem] font-semibold">{name}</span>
        <span className="text-[0.75rem] font-bold text-accent">{level}%</span>
      </div>
      <div
        aria-hidden="true"
        className="mt-[0.35rem] h-1 overflow-hidden rounded bg-[rgba(79,139,255,0.12)]"
      >
        <div
          className="h-full rounded bg-linear-to-r from-accent to-mint"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

export default PlatformBar;
