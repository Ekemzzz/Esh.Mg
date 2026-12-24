import Divider from './Divider';
import Enter from './Enter';

/**
 * Section header used by every section on the page: `lead <em>accent</em> tail`, the
 * optional lede, and the divider rule. Sections whose content opens straight after the rule
 * — About, Services, Experience, the numbers band, the platform tiles, the client quotes —
 * pass no `sub`.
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
