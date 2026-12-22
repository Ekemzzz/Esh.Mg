import { useEffect } from 'react';
import { navLinks as DEFAULT_LINKS, site } from '../../data/site';
import { useDesktopNav } from '../../hooks/useMediaQuery';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';

/**
 * Fixed header with the off-canvas mobile panel and its click-away backdrop.
 * Open state lives in App so the Escape key can prioritise nav → lightbox →
 * gallery exactly like the legacy handler did.
 */
export function Navbar({ links = DEFAULT_LINKS, activeId, open, onOpen, onClose }) {
  useLockBodyScroll(open);
  const desktop = useDesktopNav();

  // The legacy script closed the panel as soon as the viewport hit 961px.
  useEffect(() => {
    if (desktop && open) onClose();
  }, [desktop, open, onClose]);

  // Close on link click, mirroring the legacy listener on every nav anchor.
  const handleLinkClick = () => onClose();

  return (
    <>
      <nav aria-label="Main" className="nav-shell">
        <a
          className="display text-[1.45rem] leading-none tracking-[0.01em] text-ink no-underline"
          href="#hero"
        >
          {site.brand}
        </a>
        <div className="relative z-[5] flex items-center gap-[clamp(1rem,2.4vw,2.4rem)]">
          <ul id="nav-links" className={`nav-panel${open ? ' is-open' : ''}`}>
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  aria-current={activeId === link.id ? 'true' : undefined}
                  className={`nav-link${activeId === link.id ? ' is-active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => (open ? onClose() : onOpen())}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
      <div
        className={`nav-backdrop${open ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={onClose}
      />
    </>
  );
}

export default Navbar;
