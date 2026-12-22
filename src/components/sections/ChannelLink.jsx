import BrandIcon from '../ui/BrandIcon';

/**
 * One contact channel tile. The legacy markup left `mailto:` links without a
 * target, so only http(s) destinations get `target="_blank"` + `rel`.
 */
export function ChannelLink({ label, brand, href }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      className="panel flex min-w-0 items-center gap-[0.9rem] p-[0.9rem_1.2rem] text-ink no-underline transition-[border-color,transform] duration-200 ease-editorial hover:translate-x-[4px] hover:border-accent min-[768px]:shrink-0"
    >
      <BrandIcon name={brand} size={18} className="shrink-0 text-accent" />
      <span className="min-w-0 text-body-sm font-semibold [overflow-wrap:anywhere]">{label}</span>
    </a>
  );
}

export default ChannelLink;
