import { AnimatePresence, motion } from 'framer-motion';
import { categories, countFor, portfolioSection, projects } from '../../data/projects';
import { DUR, EASE } from '../../utils/motion';

/**
 * The nine disciplines, plus "All work".
 *
 * Rendered only by the suite today: `App.jsx` no longer mounts the index this belongs to (see
 * `sections/Work.jsx`), so no chip reaches a visitor until that section is put back.
 *
 * These are toggles, not navigation, so they are buttons carrying `aria-pressed`
 * inside a labelled group — the `.chip` utility styles the pressed state off the
 * same attribute, and none of them touch `btn-base`, which the page reserves for
 * its real actions. The press itself is answered in CSS (`chip:active`), since a
 * chip is pressed identically with or without script running.
 *
 * Framer's part here is small and deliberate: the one-line description of the
 * active discipline swaps with a fade, so choosing a filter visibly *does*
 * something even before the grid finishes reflowing.
 */
export function FilterBar({ active, onChange }) {
  const activeCategory = categories.find((category) => category.id === active) ?? null;
  const line = activeCategory ? activeCategory.line : portfolioSection.allHint;

  return (
    <div className="border-y border-line py-[1.15rem]">
      <div className="flex flex-wrap items-center justify-between gap-x-[1.25rem] gap-y-[0.9rem]">
        <span className="label-caps text-muted">
          Filter
          <span aria-hidden="true" className="mx-[0.5rem] text-accent">
            /
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              // Re-mount per filter so the count ticks over instead of morphing.
              key={active ?? 'all'}
              data-anim=""
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: DUR.swap, ease: EASE }}
              className="index-numeral inline-block text-[0.95rem]"
            >
              {activeCategory ? countFor(activeCategory.id) : projects.length}
            </motion.span>
          </AnimatePresence>
          <span className="ml-[0.4rem]">{portfolioSection.countLabel}</span>
        </span>

        <div role="group" aria-label="Filter the portfolio by discipline" className="flex flex-wrap gap-[0.45rem]">
          <button
            type="button"
            className="chip"
            aria-pressed={active === null}
            onClick={() => onChange(null)}
          >
            {portfolioSection.allLabel}
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className="chip"
              aria-pressed={active === category.id}
              onClick={() => onChange(category.id)}
            >
              {category.name}
              <span aria-hidden="true" data-count="true">
                {countFor(category.id)}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={active ?? 'all-line'}
          data-anim=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DUR.swap, ease: EASE }}
          className="mt-[0.9rem] max-w-[68ch] text-body-sm text-muted"
        >
          {line}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export default FilterBar;
