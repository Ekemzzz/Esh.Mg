import { useAnyScrollLock } from '../../hooks/useLockBodyScroll';

/**
 * Bottom-left "Hire Me" pill. Hidden on short landscape phones, exactly like the
 * pre-migration `@media (orientation: landscape) and (max-height: 540px)` rule, it
 * shrinks away while an overlay holds the page still, and it stays away over the
 * hero — whose own bottom rail already carries the figures and the CV.
 */
export function HireMeSticky({ href = '#contact', children = 'Hire Me', overHero = false }) {
  const locked = useAnyScrollLock();

  return (
    <a
      href={href}
      data-fixed-ui="true"
      className={`fixed bottom-[calc(2rem_+_var(--si-bottom))] left-[calc(2rem_+_var(--si-left))] z-[140] whitespace-nowrap rounded-pill bg-solid px-[1.6rem] py-[0.8rem] label-caps text-on-dark no-underline shadow-veil transition-[transform,opacity,box-shadow,background-color] duration-[400ms] ease-editorial hover:-translate-y-[3px] hover:bg-umber hover:shadow-lift max-[767px]:bottom-[calc(1rem_+_var(--si-bottom))] max-[767px]:left-[calc(1rem_+_var(--si-left))] max-[767px]:px-[1.1rem] max-[767px]:py-[0.7rem] landscape-short:hidden ${
        locked || overHero ? 'pointer-events-none scale-90 opacity-0' : ''
      }`.trim()}
    >
      {children}
    </a>
  );
}

export default HireMeSticky;
