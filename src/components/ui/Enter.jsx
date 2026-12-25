import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { EASE, DUR, FADE, NUDGE, RISE, WIPE, group, view } from '../../utils/motion';

/**
 * Framer Motion component per intrinsic tag. Only the tags the editorial sections
 * actually animate are mapped — adding one is a one-liner, and it keeps
 * `as` an explicit, checkable set instead of an arbitrary string.
 */
const TAG = {
  div: motion.div,
  span: motion.span,
  p: motion.p,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  figure: motion.figure,
  img: motion.img,
  article: motion.article,
  h2: motion.h2,
  h3: motion.h3,
};

/**
 * The scroll entrance for a single element: rise and fade once it is comfortably in
 * view, then stay. `delay` carries the rhythm where a block is one of several
 * siblings that cannot be wrapped — a section heading, say, whose margins are part
 * of the page's flow.
 *
 * `data-anim` is load-bearing, not a debug hook. Framer bakes `initial` opacity
 * into the server-rendered markup, so a visitor without script would be handed
 * blank sections; motion.css lifts it again for anything that opts in. Everything
 * animated on scroll has to carry the attribute.
 *
 * `prefers-reduced-motion` is handled once, for the whole tree, by
 * `MotionConfig reducedMotion="user"` in App.jsx: opacity still fades, the rise
 * does not happen.
 */
export function Enter({ as = 'div', delay = 0, y = 22, amount = 0.15, className = '', children, ...rest }) {
  const Tag = TAG[as] ?? motion.div;
  return (
    <Tag
      data-anim=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={view(amount)}
      transition={{ delay, duration: DUR.rise, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** The child variants a group hands down, by name. */
const CHILD = { rise: RISE, nudge: NUDGE, fade: FADE, wipe: WIPE };

/**
 * A block that arrives as one thought: one trigger for the whole group, its members
 * staggered by the parent rather than each watching for itself.
 *
 * Use it where the children genuinely belong together and fit on one screen — the
 * impact strip, the platform tiles, the three archive galleries. A group taller
 * than the viewport would animate its last rows off-screen, so those stay on
 * individual `<Enter>`s and reveal as they are reached.
 */
export function EnterGroup({ as = 'div', step = 0.08, delay = 0, amount = 0.18, className = '', children, ...rest }) {
  const Tag = TAG[as] ?? motion.div;
  const variants = useMemo(() => group({ step, delay }), [step, delay]);
  return (
    <Tag
      data-anim=""
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="shown"
      viewport={view(amount)}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * A member of a group. It carries no observer and no timing of its own: the parent
 * decides when the group arrives and how far apart its members land.
 *
 * Left outside a group it simply renders — with no `initial` of its own there is
 * nothing to bake into the markup and no label to wait for, which makes a misplaced
 * `<EnterItem>` invisible by accident impossible.
 */
export function EnterItem({ as = 'div', kind = 'rise', className = '', children, ...rest }) {
  const Tag = TAG[as] ?? motion.div;
  return (
    <Tag data-anim="" className={className} variants={CHILD[kind] ?? RISE} {...rest}>
      {children}
    </Tag>
  );
}

export default Enter;
