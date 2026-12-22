import Icon from '../ui/Icon';

/** One label/value row from the About sidebar. The glyph is decorative. */
export function InfoRow({ label, value, icon }) {
  return (
    <div className="panel flex min-w-0 items-center gap-4 p-[1.15rem_1.35rem]">
      <span className="flex w-5 shrink-0 justify-center text-accent">
        <Icon name={icon} size={20} />
      </span>
      <div className="min-w-0">
        <p className="eyebrow mb-[0.35rem]">{label}</p>
        <p className="text-body-sm font-medium text-ink break-words">{value}</p>
      </div>
    </div>
  );
}

export default InfoRow;
