import BrandIcon from '../ui/BrandIcon';

/**
 * One direct channel, as a ruled row rather than a button.
 *
 * The row prints the address itself — an inbox, a number, a handle — because the thing a
 * visitor is deciding on is not "should I click a logo" but "is this the right way to reach
 * this person". The whole row is the link and the address names where it goes, so there is no
 * label at the end of it saying what the click does; `data-channel` is the marker the
 * verification suite counts, so the rows are checkable without depending on a class string.
 *
 * The legacy markup left `mailto:` links without a target; only http(s) destinations get
 * `target="_blank"` + `rel`, which is also what keeps the noopener audit honest.
 */
export function ChannelLink({ id, label, brand, href, value }) {
  const external = href.startsWith('http');

  return (
    <li data-channel={id} className="border-t border-line">
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener' } : {})}
        className="group flex min-w-0 items-center gap-[0.9rem] py-[1.05rem] no-underline"
      >
        <BrandIcon
          name={brand}
          size={17}
          className="mt-[0.15rem] shrink-0 text-accent transition-transform duration-[300ms] ease-editorial group-hover:-translate-y-[2px]"
        />
        <span className="min-w-0 flex-1">
          <span className="label-caps block text-muted">{label}</span>
          <span className="display mt-[0.3rem] block break-words text-[1.3rem] leading-[1.2] text-ink transition-colors duration-[300ms] ease-editorial group-hover:text-accent [overflow-wrap:anywhere]">
            {value}
          </span>
        </span>
      </a>
    </li>
  );
}

export default ChannelLink;
