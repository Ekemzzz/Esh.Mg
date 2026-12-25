import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { navItems as DEFAULT_LINKS, site } from '../../data/site';
import { useDesktopNav } from '../../hooks/useMediaQuery';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { DUR, EASE } from '../../utils/motion';

/* ── The panel's own vocabulary ────────────────────────────────────────────
   These are open/close states, not the scroll-reveal labels in utils/motion, so
   they are named here rather than borrowed. The door itself is CSS: `.nav-panel`
   slides and takes its links out of the tab order with `visibility`, which has to
   keep working without script. What CSS cannot do is hand the labels in one after
   another, so the stagger — and nothing else — belongs to Framer.
   ------------------------------------------------------------------------- */
const PANEL = {
  closed: {},
  // The links start after the panel has begun to open, and let go before it has
  // finished closing.
  open: { transition: { delayChildren: 0.05, staggerChildren: 0.055 } },
};

const LINK = {
  closed: { opacity: 0, y: 12, transition: { duration: DUR.press, ease: EASE } },
  open: { opacity: 1, y: 0, transition: { duration: DUR.enter, ease: EASE } },
};

/**
 * Fixed header with the off-canvas mobile panel and its click-away backdrop.
 * Open state lives in App so the Escape key can prioritise nav → lightbox →
 * gallery exactly like the legacy handler did.
 *
 * The list it carries is the five sections plus the CV download (`navItems`), which is the one item
 * that leaves the page rather than moving within it — hence its own `download` attribute below, and
 * its empty `spy`, which is why it never takes the travelling line.
 *
 * `overHero` lifts the whole bar out of view while the first screen is up: the
 * hero carries its own three-element rail, and two navs on one screen is noise.
 * `visibility: hidden` also takes the links out of the tab order, so nothing is
 * focusable off-screen (see chrome.css).
 *
 * `armed` exists because of one detail: `useDesktopNav` answers `false` until its
 * effect has run — on the server included. Gating the stagger on it keeps the
 * static HTML free of baked `opacity: 0` links, which is also what leaves desktop
 * navigation as plain markup.
 */
export function Navbar({ links = DEFAULT_LINKS, activeId, open, onOpen, onClose, overHero = false }) {
  useLockBodyScroll(open);
  const desktop = useDesktopNav();
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    setArmed(true);
  }, []);
  const stagger = armed && !desktop;

  // The legacy script closed the panel as soon as the viewport hit 961px.
  useEffect(() => {
    if (desktop && open) onClose();
  }, [desktop, open, onClose]);

  // Close on link click, mirroring the legacy listener on every nav anchor.
  const handleLinkClick = () => onClose();

  return (
    <>
      <nav
        aria-label="Main"
        className="nav-shell"
        data-over-hero={overHero && !open ? 'true' : undefined}
      >
        {/* The wordmark, not a home link: like the hero's rail, it names the site
           rather than offering a way out of it. */}
        <span className="display text-[1.45rem] leading-none tracking-[0.01em] text-ink">
          {site.brand}
        </span>
        <div className="relative z-[5] flex items-center gap-[clamp(1rem,2.4vw,2.4rem)]">
          <motion.ul
            id="nav-links"
            className={`nav-panel${open ? ' is-open' : ''}`}
            variants={stagger ? PANEL : undefined}
            initial={stagger ? 'closed' : undefined}
            animate={stagger ? (open ? 'open' : 'closed') : undefined}
          >
            {links.map((link) => {
              // An item stays lit for every section it covers, not just the one it is named
              // after: scrolling from the experience timeline into the portfolio leaves the
              // line on Work rather than dropping it. The download item carries an empty list,
              // so it is never the lit one.
              const active = (link.spy ?? [link.id]).includes(activeId);
              return (
                <motion.li key={link.id} variants={stagger ? LINK : undefined}>
                  <a
                    href={link.href}
                    download={link.download}
                    onClick={handleLinkClick}
                    aria-current={active ? 'true' : undefined}
                    className={`nav-link${active ? ' is-active' : ''}`}
                  >
                    {link.label}
                    {/* One line, one `layoutId`: when the section changes, Framer measures
                        both boxes and travels between them. `MotionConfig reducedMotion`
                        drops layout projection to an instant change, so reduced-motion
                        visitors see the line arrive rather than slide. Desktop only — in
                        the stacked panel the colour change is the mark. */}
                    {active && desktop ? (
                      <motion.span layoutId="nav-active-line" className="nav-active-line" aria-hidden="true" />
                    ) : null}
                  </a>
                </motion.li>
              );
            })}
          </motion.ul>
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
