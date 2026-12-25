import Enter from './Enter';

/**
 * The rule under every section heading. A hairline that fades out to the right,
 * sand rather than a saturated colour — it separates without decorating.
 *
 * It arrives on opacity alone. A 1px rule has nothing to rise, and a rule that
 * slid in would read as an ornament.
 */
export function Divider({ reveal = true, delay = 0, className = '' }) {
  const cls =
    `hairline mb-[clamp(2.5rem,5vw,4.25rem)] mt-[clamp(1.5rem,3vw,2.25rem)] landscape-short:mb-8 landscape-short:mt-5 ${className}`.trim();
  return reveal ? (
    <Enter as="div" delay={delay} y={0} className={cls} aria-hidden="true" />
  ) : (
    <div className={cls} aria-hidden="true" />
  );
}

export default Divider;
