import { useReveal } from '../../hooks/useReveal';

/**
 * Scroll-reveal wrapper. Replaces the legacy `.reveal` class plus the observer
 * loop in script.js; the element opts into the cascade on mount and stays
 * visible once fired.
 */
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag ref={ref} className={`reveal${visible ? ' is-visible' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

export default Reveal;
