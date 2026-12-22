import Divider from './Divider';
import Reveal from './Reveal';

/**
 * Section header used by every page block: `lead <em>accent</em> tail`, an
 * optional lede and the divider rule.
 *
 * Typography is the design system's, not the section's: the headline is the
 * display serif at `text-display-3` (size, leading and optical tracking all come
 * from the token) and the emphasised word keeps the italic accent the
 * pre-migration page used.
 *
 * `headingId` is picked up by the owning `<section aria-labelledby>` so the block
 * becomes a named landmark instead of an anonymous region.
 */
export function SectionHeading({
  lead,
  accent,
  tail = '',
  sub,
  className = '',
  headingId,
}) {
  return (
    <>
      <Reveal
        as="h2"
        id={headingId}
        className={`text-display-3 mb-[1.15rem] ${className}`.trim()}
      >
        {lead} <em className="text-accent">{accent}</em>
        {tail}
      </Reveal>
      {sub ? <Reveal as="p" className="lede measure">{sub}</Reveal> : null}
      <Divider />
    </>
  );
}

export default SectionHeading;
