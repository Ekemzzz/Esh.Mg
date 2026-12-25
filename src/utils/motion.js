/**
 * The animation system, in one file.
 *
 * Two rules decide where a movement belongs, and every component obeys them:
 *
 *   • CSS owns the states an element answers on its own — hover, focus, pressed —
 *     and anything that runs forever (the marquee, the film grain). Those have to
 *     keep working without script, and they are cheap because the browser already
 *     batches them by selector.
 *   • Framer Motion owns arrival, departure and re-flow: the scroll reveals, the
 *     mobile panel, the portfolio filter, the overlays, the nav's active underline.
 *     Movements with a beginning and an end, which is exactly what a stylesheet is
 *     bad at and a runtime is good at.
 *
 * `prefers-reduced-motion` is honoured in three places and never a fourth:
 *   1. `MotionConfig reducedMotion="user"` (App.jsx) — Framer stops animating
 *      transform values anywhere in the tree. It covers gestures and `layout` /
 *      `layoutId` projection too (motion-dom drops the layout animation to
 *      `type: false`), so a press, a slide or a sliding underline becomes an
 *      instant change rather than a movement. Opacity still fades, which is the
 *      part that carries meaning.
 *   2. `useParallax` — the one scroll-driven transform, which (1) cannot reach.
 *   3. The `@media (prefers-reduced-motion: reduce)` block in motion.css — the
 *      CSS-owned half, including the button hover lift.
 *
 * Nothing here animates width, height, offset or margin. Everything moves on
 * opacity, transform and clip-path, so no animation can cause a layout shift.
 */

/** `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)`. The only curve in use. */
export const EASE = [0.22, 1, 0.36, 1];

/** Five durations. A transition that needs a sixth number is a design change. */
export const DUR = {
  press: 0.18, // a button answering a finger
  swap: 0.26, // a value changing in place — the filter count, the active line
  enter: 0.55, // an overlay arriving; exits run at `swap`, so nothing lingers on the way out
  rise: 0.85, // a block rising into view on scroll
  hero: 1.6, // the photograph opening
};

/** Reveals fire once and stay: scrolling back and forth never re-plays a section. */
export const view = (amount = 0.15) => ({ once: true, amount });

/* ── Variants ──────────────────────────────────────────────────────────────
   Every one is a module-level constant, so a component's variant identity is
   stable across renders and the values below are the whole vocabulary.
   ------------------------------------------------------------------------- */

/** The one entrance the site uses: a fade and a short rise. */
export const RISE = {
  hidden: { opacity: 0, y: 22 },
  shown: { opacity: 1, y: 0, transition: { duration: DUR.rise, ease: EASE } },
};

/** The same rhythm at type scale — a line of a heading, a small control. */
export const NUDGE = {
  hidden: { opacity: 0, y: 10 },
  shown: { opacity: 1, y: 0, transition: { duration: DUR.enter, ease: EASE } },
};

/** Nothing moves; the block simply arrives. */
export const FADE = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: DUR.enter, ease: EASE } },
};

/** Images open from the centre band outwards, then never move again. */
export const WIPE = {
  hidden: { opacity: 0, clipPath: 'inset(12% 0% 12% 0%)' },
  shown: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: DUR.hero, ease: EASE },
  },
};

/**
 * A parent that only orchestrates: it animates nothing of its own, it hands the
 * label down to its children with a cadence. One entrance for the group, one
 * trigger for the whole group, which is what keeps a list arriving as a thought
 * rather than as nine separate events.
 */
export const group = ({ step = 0.08, delay = 0 } = {}) => ({
  hidden: {},
  shown: { transition: { delayChildren: delay, staggerChildren: step } },
});

/* ── Mount-time entrances ──────────────────────────────────────────────────
   Spread onto a motion element above the fold, where there is no scroll to wait
   for. The hero is the only place that needs them.
   ------------------------------------------------------------------------- */

/** The first screen's entrance: rise and fade, timed rather than staggered. */
export const mountRise = (delay = 0, y = 26) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: DUR.rise, ease: EASE },
});

/* ── Gestures ──────────────────────────────────────────────────────────── */

/**
 * Buttons. The hover lift stays in `btn-base`, because it has to survive without
 * script; Framer answers the press with opacity alone. A transform written here
 * would win against the stylesheet permanently — an inline style beats every
 * selector — and the hover rule would silently stop working.
 */
export const PRESS = {
  whileTap: { opacity: 0.72 },
  transition: { duration: DUR.press, ease: EASE },
};
