import Reveal from './Reveal';

/**
 * The rule under every section heading. A hairline that fades out to the right,
 * sand rather than a saturated colour — it separates without decorating.
 */
export function Divider({ reveal = true, className = '' }) {
  const cls =
    `hairline mb-[clamp(2.5rem,5vw,4.25rem)] mt-[clamp(1.5rem,3vw,2.25rem)] landscape-short:mb-8 landscape-short:mt-5 ${className}`.trim();
  return reveal ? (
    <Reveal as="div" className={cls} aria-hidden="true" />
  ) : (
    <div className={cls} aria-hidden="true" />
  );
}

export default Divider;
