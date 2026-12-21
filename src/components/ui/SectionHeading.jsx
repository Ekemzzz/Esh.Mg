import Divider from './Divider';
import Reveal from './Reveal';

/**
 * Section header used by every page block: `lead <em>accent</em> tail`, an
 * optional sub-line and the divider rule. The <em> keeps the legacy italic
 * accent treatment instead of a wrapper span.
 */
export function SectionHeading({ lead, accent, tail = '', sub, className = '' }) {
  return (
    <>
      <Reveal
        as="h2"
        className={`mb-4 text-section font-extrabold leading-[1.1] tracking-[-0.02em] ${className}`.trim()}
      >
        {lead} <em className="text-accent italic">{accent}</em>
        {tail}
      </Reveal>
      {sub ? (
        <Reveal as="p" className="text-muted max-w-[62ch] text-[1.12rem] leading-[1.8] max-[767px]:text-base">
          {sub}
        </Reveal>
      ) : null}
      <Divider />
    </>
  );
}

export default SectionHeading;
