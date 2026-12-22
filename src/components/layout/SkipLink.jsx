/** First focusable thing on the page; slides in when focused. */
export function SkipLink({ href = '#main', children = 'Skip to main content' }) {
  return (
    <a
      href={href}
      className="label-caps fixed left-[10px] top-[calc(10px_+_var(--si-top))] z-[600] -translate-y-[140%] rounded-field bg-solid px-3.5 py-2 text-on-dark no-underline transition-transform duration-200 ease-editorial focus-visible:translate-y-0"
    >
      {children}
    </a>
  );
}

export default SkipLink;
