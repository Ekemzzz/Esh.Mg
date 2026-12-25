import { attributions } from '../../data/caseStudies.js';

/**
 * The mark for a figure's attribution: filled square = produced by me, outlined =
 * reported at the time, dashed = the size of the room I worked in. Declared once
 * here so the case files and the experience timeline cannot drift apart.
 */
const MARK = {
  direct: 'border border-solid bg-solid',
  reported: 'border border-accent',
  community: 'border border-dashed border-muted',
};

const NAME = new Map(attributions.map((item) => [item.id, item.name]));

/** The tier name beside its mark. Reads as text, so a screen reader gets the tier. */
export function AttributionMark({ id }) {
  return (
    <span className="label-caps inline-flex items-center gap-[0.4rem] text-muted">
      <span aria-hidden="true" className={`h-[6px] w-[6px] shrink-0 rounded-pill ${MARK[id] ?? MARK.reported}`} />
      {NAME.get(id) ?? id}
    </span>
  );
}

export default AttributionMark;
