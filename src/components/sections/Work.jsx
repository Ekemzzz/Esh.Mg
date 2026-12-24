import { AnimatePresence, motion } from 'framer-motion';
import Container from '../ui/Container';
import Enter from '../ui/Enter';
import SectionHeading from '../ui/SectionHeading';
import FilterBar from '../portfolio/FilterBar';
import ProjectTile from '../portfolio/ProjectTile';
import { DUR, EASE, NUDGE } from '../../utils/motion';
import { categories, portfolioLabels, portfolioSection, projects, projectsIn } from '../../data/projects';

/**
 * The portfolio index: nine disciplines, eleven projects, one filter.
 *
 * `App.jsx` no longer mounts this: the experience rows open a project file directly and the
 * archive is the route into the files. The section is kept — filter, tile rhythm and copy —
 * because it is the only place the eleven projects are laid out as an index, and the suite
 * renders it on its own so that mapping cannot rot while it is off the page.
 *
 * While it was mounted, the filter lived in `App` rather than here, because opening a project
 * hands the viewport over to an overlay that had to step through *the current result set* and
 * hand a click back to the archive galleries. Two components holding halves of one piece of
 * state is how overlays end up out of sync.
 *
 * The grid is twelve columns from 992px and the tiles cycle through six positions
 * (see `ProjectTile`), so a filtered result is re-set as a spread rather than
 * dropping into an even row of identical boxes.
 */
export function Work({ filter = null, onFilterChange, onOpen }) {
  const visible = filter ? projectsIn(filter) : projects;
  const active = categories.find((category) => category.id === filter) ?? null;

  return (
    <section id="work" aria-labelledby="work-heading" className="section-pad bg-band">
      <Container>
        <SectionHeading
          headingId="work-heading"
          lead={portfolioSection.titleLead}
          accent={portfolioSection.titleAccent}
          tail={portfolioSection.titleTail}
          sub={portfolioSection.sub}
        />

        <Enter as="div" className="section-flow mt-[2.2rem]" delay={0.05}>
          <FilterBar active={filter} onChange={onFilterChange} />
        </Enter>

        {visible.length ? (
          <motion.ul
            layout
            /* The grid grows and shrinks as a filter is chosen; the outline moving is
               the same movement as the tiles moving, so it keeps the same number. */
            transition={{ duration: DUR.enter, ease: EASE, layout: { duration: DUR.enter, ease: EASE } }}
            className="section-flow grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.4rem,2.4vw,2rem)] gap-y-[2.9rem] min-[620px]:grid-cols-[repeat(2,minmax(0,1fr))] min-[992px]:grid-cols-[repeat(12,minmax(0,1fr))] min-[992px]:gap-x-[clamp(1.6rem,2.2vw,2.1rem)] max-[767px]:mt-8 max-[767px]:gap-y-7"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((project, index) => (
                <ProjectTile
                  key={project.id}
                  project={project}
                  index={index}
                  activeCategory={filter}
                  onOpen={onOpen}
                />
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          /* A discipline with no write-up says so, instead of showing a card that
             was never earned. `active` is always set here — a filter with no
             projects is the only way to reach this branch. */
          <motion.div
            key={filter}
            variants={NUDGE}
            initial="hidden"
            animate="shown"
            data-anim=""
            className="section-flow mt-[2.4rem] max-w-[62ch] border border-line bg-paper px-[clamp(1.4rem,3.5vw,2.4rem)] py-[clamp(1.6rem,3.5vw,2.2rem)]"
          >
            <span className="eyebrow">{portfolioLabels.uncatalogued}</span>
            <h3 className="display mt-[0.7rem] text-display-5 text-ink">{active?.name}</h3>
            <p className="mt-[0.8rem] text-body-sm text-muted">{active?.line}</p>
            <p className="mt-[1.1rem] text-body-sm leading-[1.7] text-muted">
              {portfolioSection.uncataloguedBody}
            </p>
            <a
              href="#contact"
              className="mt-[1.4rem] inline-flex items-center gap-[0.4rem] text-label-xs uppercase text-accent no-underline underline-offset-4 hover:underline"
            >
              {portfolioSection.uncataloguedLink}
            </a>
          </motion.div>
        )}

        {/* The disciplines offered without a case study, stated once, in the
            unfiltered view, where the honest answer sits beside the real work. */}
        {!filter ? (
          <Enter
            as="p"
            delay={0.05}
            className="mt-[2.4rem] max-w-[64ch] border-t border-line pt-[1.4rem] text-body-sm text-muted"
          >
            {portfolioSection.capabilityLead}{' '}
            {categories
              .filter((category) => projectsIn(category.id).length === 0)
              .map((category) => category.name)
              .join(' and ')}{' '}
            {portfolioSection.capabilityTail}{' '}
            <a href="#contact" className="text-accent no-underline underline-offset-4 hover:underline">
              {portfolioSection.uncataloguedLink}
            </a>
            .
          </Enter>
        ) : null}

        <Enter as="p" className="mt-[1.6rem] max-w-[64ch] text-body-sm text-muted">
          {portfolioSection.archiveLead}{' '}
          <a href="#content" className="text-accent no-underline underline-offset-4 hover:underline">
            {portfolioSection.archiveCount}
          </a>{' '}
          {portfolioSection.archiveTail}
        </Enter>
      </Container>
    </section>
  );
}

export default Work;
