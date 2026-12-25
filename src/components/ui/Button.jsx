import { motion } from 'framer-motion';
import { PRESS } from '../../utils/motion';

/**
 * Anchor-styled button. Four editorial skins: `primary` is the solid action (cocoa on
 * ivory) and is reserved for the two places the page asks for something — sending a
 * message and downloading the CV — `outline` is a hairline rule that fills on hover,
 * and the two inverses belong on photography. Typography comes from `btn-base` —
 * uppercase, label-tracked, never bold.
 *
 * The hover lift and the pressed release are CSS (`btn-base`), because they have to
 * answer a pointer on a page with no script running. Framer adds the one thing a
 * stylesheet cannot: a press that fades on opacity, which is what makes a tap on
 * touch feel answered instead of merely lifted. See `PRESS` in utils/motion for why
 * the tap never touches transform.
 *
 * Anything in `...rest` reaches the anchor, which is how the CV link carries
 * `download`.
 */
const SKIN = {
  primary: 'btn-solid',
  outline: 'btn-outline',
  invert: 'btn-invert',
  ghost: 'btn-ghost',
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
      <motion.a
        href={href}
        className={cls}
        {...PRESS}
        {...(external ? { target: '_blank', rel: 'noopener' } : {})}
        {...rest}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" className={cls} {...PRESS} {...rest}>
      {children}
    </motion.button>
  );
}

export default Button;
