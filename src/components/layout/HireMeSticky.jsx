import { useAnyScrollLock } from '../../hooks/useLockBodyScroll';

/**
 * Bottom-left "Hire Me" pill. Hidden on short landscape phones, exactly like the
 * legacy `@media (orientation: landscape) and (max-height: 540px)` rule, and it
 * shrinks away while an overlay holds the page still.
 */
export function HireMeSticky({ href = '#contact', children = 'Hire Me' }) {
  const locked = useAnyScrollLock();

  return (
    <a
      href={href}
      data-fixed-ui="true"
      className={`fixed bottom-[calc(2rem_+_var(--si-bottom))] left-[calc(2rem_+_var(--si-left))] z-[140] whitespace-nowrap rounded-full bg-accent px-[1.6rem] py-[0.75rem] text-[0.88rem] font-bold tracking-[0.06em] text-white no-underline shadow-[0_4px_24px_rgba(79,139,255,0.45)] transition-[transform,opacity,box-shadow] duration-300 hover:-translate-y-[3px] hover:scale-105 hover:shadow-[0_8px_32px_rgba(79,139,255,0.6)] max-[767px]:bottom-[calc(1rem_+_var(--si-bottom))] max-[767px]:left-[calc(1rem_+_var(--si-left))] max-[767px]:px-[1.1rem] max-[767px]:py-[0.7rem] landscape-short:hidden ${
        locked ? 'pointer-events-none scale-90 opacity-0' : ''
      }`.trim()}
    >
      {children}
    </a>
  );
}

export default HireMeSticky;
