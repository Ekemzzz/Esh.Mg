import BrandIcon from '../ui/BrandIcon';
import { footerSocials } from '../../data/links';
import { site } from '../../data/site';

/** Copyright line + the six social marks. */
export function Footer() {
  return (
    <footer className="shell-pad flex flex-wrap items-center justify-between gap-4 border-t border-line pt-[2.2rem] pb-[calc(2.2rem_+_var(--si-bottom))] max-[620px]:pb-[calc(5rem_+_var(--si-bottom))] max-[480px]:flex-col max-[480px]:justify-center max-[480px]:text-center">
      <p className="text-[0.78rem] text-muted">{site.copyright}</p>
      <div className="flex flex-wrap items-center gap-4 max-[480px]:justify-center">
        {footerSocials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener"
            aria-label={social.label}
            className="text-muted transition-colors hover:text-accent"
          >
            <BrandIcon name={social.brand} size={17} />
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
