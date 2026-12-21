import Reveal from './Reveal';

/** The 1px accent rule under every section heading. */
export function Divider({ reveal = true }) {
  const cls =
    'mb-12 mt-8 h-px w-full bg-linear-to-r from-accent to-transparent opacity-20 landscape-short:mb-8 landscape-short:mt-5';
  return reveal ? <Reveal as="div" className={cls} aria-hidden="true" /> : <div className={cls} aria-hidden="true" />;
}

export default Divider;
