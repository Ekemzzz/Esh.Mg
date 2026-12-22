/**
 * Anchor-styled button. Two editorial skins: `primary` is the single solid
 * action (cocoa on ivory), `outline` is a hairline rule that fills on hover.
 * Typography comes from `btn-base` — uppercase, label-tracked, never bold.
 */
const SKIN = {
  primary: 'btn-solid',
  outline: 'btn-outline',
};

export function Button({
  variant = 'primary',
  href,
  children,
  className = '',
  external = false,
  ...rest
}) {
  const base = `btn-base ${SKIN[variant] ?? SKIN.outline} max-[480px]:w-full max-[480px]:justify-center`;
  const cls = `${base} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener' } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}

export default Button;
