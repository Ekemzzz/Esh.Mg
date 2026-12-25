/**
 * The content column. A section owns its own rhythm (`section-pad`); this only
 * centres and caps the measure, so page width stays one decision in tokens.css.
 *
 * `width`: `shell` (1200px, every content section and the hero) · `wide` (1280px) ·
 * `mid` (960px, the tool strip).
 */
const WIDTH = {
  shell: 'max-w-shell',
  wide: 'max-w-wide',
  mid: 'max-w-mid',
};

export function Container({ as: Tag = 'div', width = 'shell', className = '', children, ...rest }) {
  return (
    <Tag
      className={`mx-auto w-full ${WIDTH[width] ?? WIDTH.shell} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default Container;
