/** First focusable thing on the page; slides in when focused. */
export function SkipLink({ href = '#main', children = 'Skip to main content' }) {
  return (
    <a
      href={href}
      className="fixed left-[10px] top-[calc(10px_+_var(--si-top))] z-[600] -translate-y-[140%] rounded-md bg-accent px-3.5 py-2 text-[12px] uppercase tracking-[0.08em] text-white no-underline transition-transform focus-visible:translate-y-0"
    >
      {children}
    </a>
  );
}

export default SkipLink;
