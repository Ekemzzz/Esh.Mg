import Divider from './Divider';
import Enter from './Enter';

/**
 * Section header used by the page blocks that print one: `lead <em>accent</em> tail`,
 * an optional lede and the divider rule. Experience is the exception — it prints no
 * heading at all and names its region with a screen-reader-only h2 instead.
 *
 * Typography is the design system's, not the section's: the headline is the
 * display serif at `text-display-3` (size, leading and optical tracking all come
 * from the token) and the emphasised word keeps the italic accent the
 * pre-migration page used.
 *
 * `headingId` is picked up by the owning `<section aria-labelledby>` so the block
 * becomes a named landmark instead of an anonymous region.
 *
 * The three parts arrive on a shared cadence — headline, sentence, rule — which is
 * the same rhythm every other section on the page uses. They are deliberately not
 * wrapped in a group: their margins collapse with the page around them, and a
 * container would turn that into extra space under every heading on the site.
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
      <Enter
        as="h2"
        id={headingId}
        className={`text-display-3 mb-[1.15rem] ${className}`.trim()}
      >
        {lead} <em className="text-accent">{accent}</em>
        {tail}
      </Enter>
      {sub ? (
        <Enter as="p" delay={0.08} className="lede measure">
          {sub}
        </Enter>
      ) : null}
      <Divider delay={sub ? 0.16 : 0.08} />
    </>
  );
}

export default SectionHeading;
