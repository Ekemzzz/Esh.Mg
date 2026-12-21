/** Anchor-styled button. `primary` = filled accent, `outline` = hairline border. */
export function Button({
  variant = 'primary',
  href,
  children,
  className = '',
  external = false,
  ...rest
}) {
  const base =
    'btn-base max-[480px]:w-full max-[480px]:justify-center';
  const skin =
    variant === 'primary'
      ? 'bg-accent text-white hover:opacity-85'
      : 'border border-line text-ink hover:border-accent hover:text-accent';

  if (href) {
    return (
      <a
        href={href}
        className={`${base} ${skin} ${className}`.trim()}
        {...(external ? { target: '_blank', rel: 'noopener' } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={`${base} ${skin} ${className}`.trim()} {...rest}>
      {children}
    </button>
  );
}

export default Button;
