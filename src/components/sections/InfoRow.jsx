import Icon from '../ui/Icon';

/**
 * One row of the About ledger: glyph, label, value, hairline. It is a `div`
 * wrapping a `dt`/`dd` pair because that is the grouping the content model of
 * `<dl>` allows; the ruling lives on the row, not on the list.
 */
export function InfoRow({ label, value, icon }) {
  return (
    <div className="flex min-w-0 items-baseline gap-[0.7rem] border-b border-line py-[0.72rem]">
      <span className="self-center text-accent">
        <Icon name={icon} size={16} />
      </span>
      <dt className="label-caps shrink-0 text-muted">{label}</dt>
      <dd className="ml-auto min-w-0 text-right text-body-sm font-medium text-ink break-words">
        {value}
      </dd>
    </div>
  );
}

export default InfoRow;
