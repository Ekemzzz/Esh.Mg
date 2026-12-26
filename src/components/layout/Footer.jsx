import { ArrowUp } from 'lucide-react';
import BrandIcon from '../ui/BrandIcon';
import Container from '../ui/Container';
import Enter from '../ui/Enter';
import { contactChannels, footerSocials } from '../../data/links';
import { serviceGroups } from '../../data/services';
import { footer, navLinks, pageSections, site } from '../../data/site';

/**
 * A column link. Deliberately neither `nav-link` nor `btn-base`: the first is the header's and
 * its class string is how the suite measures the nav, the second is reserved for the page's
 * four real actions. The footer only routes — back into the page, out to a channel.
 */
const LINK =
  'inline-block max-w-full text-body-sm text-muted no-underline transition-colors duration-[300ms] ease-editorial hover:text-ink';

/** Four links, one rule, no card: the colophon of a printed report rather than a SaaS footer. */
function Column({ title, links }) {
  return (
    <nav aria-label={title} className="min-w-0">
      <h3 className="label-caps text-ink">{title}</h3>
      <ul className="mt-[0.95rem] grid gap-y-[0.5rem]">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener' } : {})}
              className={LINK}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * The colophon. Everything on the page is reachable from here in one move: the five headings
 * the nav carries, the six sections it does not, the four disciplines as deep links into the
 * Services index, and the four direct channels repeated from Hire Me.
 *
 * The four columns are given equal weight on purpose — a footer with one loud column and three
 * quiet ones reads as an afterthought, and this is the last thing on the page that is not the
 * last thing on the page.
 */
export function Footer() {
  const columns = [
    { title: footer.columns.navigate, links: navLinks },
    { title: footer.columns.page, links: pageSections },
    {
      title: footer.columns.services,
      links: serviceGroups.map((group) => ({
        label: group.title,
        href: `#service-${group.id}`,
      })),
    },
    {
      title: footer.columns.direct,
      links: contactChannels.map(({ label, href }) => ({
        label,
        href,
        external: href.startsWith('http'),
      })),
    },
  ];

  return (
    <footer className="shell-pad border-t border-line-strong bg-page pt-[clamp(3.2rem,6.5vw,4.8rem)] pb-[calc(1.6rem_+_var(--si-bottom))] max-[620px]:pb-[calc(5.4rem_+_var(--si-bottom))]">
      <Container>
        <div className="grid items-start gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-[2.8rem] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
          {/* ── The mark ────────────────────────────────────────────────────── */}
          <div className="min-w-0">
            <Enter as="p" className="display break-words text-[clamp(2.1rem,4vw,2.9rem)] leading-[1.05] text-ink">
              {site.brand}
            </Enter>
            <Enter as="p" delay={0.05} className="label-caps mt-[0.75rem] text-muted">
              {site.name} · {site.role}
            </Enter>
            {/* The standfirst that used to follow the identity line is gone by instruction, so the mark
                column goes straight from the name to the route into the form. */}
            <Enter as="p" delay={0.1} className="mt-[1.3rem]">
              <a href="#contact" className="text-body-sm text-ink underline underline-offset-[5px]">
                {footer.cta}
              </a>
            </Enter>
          </div>

          {/* ── The index ───────────────────────────────────────────────────── */}
          <div className="grid gap-x-[1.6rem] gap-y-[2.4rem] min-[560px]:grid-cols-2 min-[1180px]:grid-cols-4">
            {columns.map((column) => (
              <Column key={column.title} {...column} />
            ))}
          </div>
        </div>

        {/* ── The bottom bar ────────────────────────────────────────────────── */}
        <div className="mt-[clamp(2.8rem,6vw,4.2rem)] flex flex-wrap items-center justify-between gap-x-[1.6rem] gap-y-[1.1rem] border-t border-line pt-[1.5rem] max-[480px]:justify-center max-[480px]:text-center">
          <p className="text-small text-muted">{site.copyright}</p>

          <div className="flex flex-wrap items-center gap-x-[1.15rem] gap-y-[0.8rem] max-[480px]:justify-center">
            {/* The label that used to stand before these marks is gone by instruction, so the row opens
                on the icons themselves — each one still named for a screen reader. */}
            <div className="flex flex-wrap items-center gap-4">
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

            <a href="#hero" className={`flex items-center gap-[0.45rem] ${LINK}`}>
              {footer.backToTop}
              <ArrowUp size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
