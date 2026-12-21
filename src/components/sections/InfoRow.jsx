import Icon from '../ui/Icon';
import { eyebrow } from '../../utils/styles';

/** One label/value row from the About sidebar. The glyph is decorative. */
export function InfoRow({ label, value, icon }) {
  return (
    <div className="flex min-w-0 items-center gap-4 rounded-xl border border-line bg-surface p-[1.1rem_1.3rem]">
      <span className="flex w-5 shrink-0 justify-center text-accent">
        <Icon name={icon} size={20} />
      </span>
      <div className="min-w-0">
        <p className={`${eyebrow} mb-[2px]`}>{label}</p>
        <p className="text-[0.9rem] font-semibold text-ink break-words">{value}</p>
      </div>
    </div>
  );
}

export default InfoRow;
