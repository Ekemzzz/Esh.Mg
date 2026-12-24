import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { archives, categories, portfolioLabels } from '../../data/projects';
import { testimonials } from '../../data/testimonials';
import { DUR, EASE } from '../../utils/motion';

/** Discipline ids print as the names the filter bar promised. */
const CATEGORY_NAME = new Map(categories.map((category) => [category.id, category.name]));

/** The archive tile this project can be traced back into, if any. */
const ARCHIVE = new Map(archives.map((archive) => [archive.id, archive]));

/** A project's own testimonial, matched on the client named in the quote's attribution. */
const quoteFor = (name) => testimonials.find((item) => item.role.includes(name)) ?? null;

/* ── How a spread arrives ─────────────────────────────────────────────────
   The scrim fades, the sheet rises, and the three parts of the sheet — the
   running head, the output, the dossier — come up a breath apart behind it. That
   is one movement read as three, which is what a printed spread does when you open
   it. Exiting runs at `swap`: a dismissed case study should be gone before you
   start looking for it. The head fades rather than rises because it is `sticky`,
   and a transform on the way in would move what it is sticking to.
   ------------------------------------------------------------------------- */
const SPREAD = {
  hidden: { opacity: 0, y: 26 },
  shown: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.enter, ease: EASE, staggerChildren: 0.09 },
  },
  gone: { opacity: 0, y: 12, transition: { duration: DUR.swap, ease: EASE } },
};

const HEAD = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: DUR.enter, ease: EASE } },
  gone: { opacity: 0, transition: { duration: DUR.swap, ease: EASE } },
};

const COLUMN = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: DUR.rise, ease: EASE } },
  gone: { opacity: 0, transition: { duration: DUR.swap, ease: EASE } },
};

/**
 * The individual project view.
 *
 * One overlay rather than a route: the site is deliberately a single page, so a
 * case study opens as a spread — the output on the left, the dossier on the right, or
 * the dossier split down the middle of the page where an engagement was never exported
 * as files. Every block prints only when the data has it, which is what keeps six
 * projects without metrics from borrowing somebody else's numbers, and the ones never
 * described by their impact from claiming one.
 *
 * The dark surface is opt-in through `data-surface="dark"` (base.css remaps the
 * colour roles), so this file contains no colour of its own. `suspended` hands the
 * focus trap to the lightbox while a full-size piece is open on top, exactly as
 * `GalleryModal` does.
 */
export function ProjectDetail({
  project,
  onClose,
  onStep,
  onZoom,
  onOpenArchive,
  suspended = false,
}) {
  const open = Boolean(project);
  const ref = useRef(null);
  useLockBodyScroll(open);
  useFocusTrap(ref, open && !suspended);

  // A new project is a new spread: start at the top, as the galleries do.
  useEffect(() => {
    if (open && ref.current) ref.current.scrollTop = 0;
  }, [open, project?.id]);

  const media = project ? project.media.filter(Boolean) : [];
  const lead = media[0] ?? null;
  const strip = media.slice(1);
  /* A record can also file its client's words in the testimonial band alone — `quoteInFile: false`
     — so the spread ends on the work. The quote stays on the page; this file stops closing on it. */
  const quote =
    project && project.quoteInFile !== false ? quoteFor(project.name) : null;
  const headingId = project ? `project-${project.id}-title` : 'project-title';

  /* A record can file its figures in `caseStudies.js` alone — `resultsInFile: false` — and leave this
     file a statement of the work; that section is no longer mounted, so a visitor never reads
     them. Only a record with no numbers at all gets the sentence saying so, which must not print
     where figures exist but are filed somewhere else. */
  const fileResults =
    project?.results.length && project.resultsInFile !== false ? project.results : null;
  const unmeasured = Boolean(project) && project.results.length === 0;

  /* A spread with no output to show is one column, and every line runs the width of the page.
     Where there is a plate, the dossier is already only the right half and keeps the measure
     that half can hold. */
  const bulletMeasure = lead ? 'max-w-[52ch]' : 'max-w-none';

  /* The client's own words, lifted once so it can be placed where the work is: under the files
     where there are files, at the end of the dossier in a spread that exported none. */
  const quoteBlock = quote ? (
    <figure className="mt-[2.2rem] border-l-2 border-accent pl-[1.15rem]">
      <blockquote className="display text-body-lg leading-[1.6] break-words text-on-dark">
        “{quote.quote}”
      </blockquote>
      <figcaption className="label-caps mt-[0.8rem] text-muted">
        {quote.name} · {quote.role}
      </figcaption>
    </figure>
  ) : null;

  const onBackdrop = (event) => {
    if (event.target === ref.current) onClose();
  };

  return createPortal(
    <AnimatePresence>
      {project ? (
        <motion.div
          ref={ref}
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: DUR.swap, ease: EASE } }}
          transition={{ duration: DUR.enter, ease: EASE }}
          onClick={onBackdrop}
          data-surface="dark"
          role="dialog"
          aria-modal="true"
          aria-labelledby={headingId}
          className="shell-pad fixed inset-0 z-[350] overflow-y-auto overscroll-contain bg-scrim pt-[1.25rem] pb-[3rem] backdrop-blur-[10px] [-webkit-overflow-scrolling:touch] max-[767px]:pt-[calc(1rem_+_var(--si-top))] max-[767px]:pb-[calc(2rem_+_var(--si-bottom))]"
        >
          <motion.div
            variants={SPREAD}
            initial="hidden"
            animate="shown"
            exit="gone"
            className="mx-auto w-full max-w-shell"
          >
            {/* ── Head ─────────────────────────────────────────────────────── */}
            <motion.div
              variants={HEAD}
              className="sticky top-0 z-[3] -mx-[0.5rem] mb-[1.6rem] flex items-center gap-[0.5rem] bg-scrim px-[0.5rem] py-[0.6rem] backdrop-blur-[8px]"
            >
              {/* The bar carries the mark in place of the name and the count: the logo is the name,
                  drawn, and the arrows already say this file is one of several. A project that was
                  never given a mark keeps the word, set as a word. */}
              <span className="min-w-0 flex-1">
                {project.logo ? (
                  <img
                    src={project.logo}
                    alt={project.logoAlt}
                    width={project.logoWidth}
                    height={project.logoHeight}
                    decoding="async"
                    className="block h-[clamp(1.75rem,3.4vw,2.4rem)] w-auto max-w-full object-contain"
                  />
                ) : (
                  <span className="display block truncate text-display-5 text-on-dark">
                    {project.name}
                  </span>
                )}
              </span>
              <button
                type="button"
                onClick={() => onStep(-1)}
                aria-label="Previous project"
                className="icon-btn shrink-0 max-[560px]:hidden"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onStep(1)}
                aria-label="Next project"
                className="icon-btn shrink-0 max-[560px]:hidden"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
              <button type="button" onClick={onClose} aria-label={portfolioLabels.close} className="icon-btn shrink-0">
                <X size={18} aria-hidden="true" />
              </button>
            </motion.div>

            {/* Two columns only while there is output to set beside the dossier. Where there is
                none, the page is divided further down instead — inside the dossier itself. */}
            <div
              className={`grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(2rem,4vw,3.75rem)] ${
                lead
                  ? 'gap-y-[2.5rem] min-[992px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]'
                  : ''
              }`.trim()}
            >
              {/* ── The output ─────────────────────────────────────────────── */}
              <motion.div variants={COLUMN} className="min-w-0">
                {lead ? (
                  <figure className="min-w-0">
                    <div className="plate">
                      <motion.img
                        src={lead.full}
                        alt={lead.alt}
                        width={lead.fullWidth}
                        height={lead.fullHeight}
                        decoding="async"
                        initial={{ clipPath: 'inset(0 0 100% 0)' }}
                        animate={{ clipPath: 'inset(0 0 0% 0)' }}
                        transition={{ delay: 0.12, duration: DUR.rise, ease: EASE }}
                        className="relative block h-auto w-full"
                      />
                    </div>
                    <figcaption className="label-caps mt-[1.4rem] text-muted">
                      {lead.caption ?? lead.alt}
                      {lead.kind === 'motion' ? (
                        <span className="ml-[0.6rem] text-accent">{portfolioLabels.motion}</span>
                      ) : null}
                    </figcaption>
                  </figure>
                ) : null}

                {strip.length ? (
                  <div className="mt-[1.6rem] flex gap-[0.6rem] overflow-x-auto pb-[0.4rem] [scrollbar-width:none] [-webkit-overflow-scrolling:touch]">
                    {strip.map((item) => (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => onZoom(item.zoomIndex)}
                        aria-label={`View full size: ${item.alt}`}
                        className="relative aspect-square w-[5.5rem] shrink-0 cursor-pointer overflow-hidden rounded-tile border border-line bg-transparent p-0 transition-[transform,border-color] duration-300 ease-editorial hover:scale-[1.04] hover:border-accent"
                      >
                        <img
                          src={item.src}
                          alt=""
                          width={item.width}
                          height={item.height}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                        {/* The one moving file in the archive is marked as such, so a
                            visitor knows which thumbnail will loop when enlarged. */}
                        {item.kind === 'motion' ? (
                          <span className="label-caps absolute bottom-0 left-0 rounded-field bg-solid px-[0.3rem] py-[0.1rem] text-on-dark">
                            {portfolioLabels.motion}
                          </span>
                        ) : null}
                      </button>
                    ))}
                  </div>
                ) : null}

                {project.archives?.length ? (
                  <div className="mt-[1.4rem] flex flex-wrap gap-[0.5rem]">
                    {project.archives.map((id) => {
                      const archive = ARCHIVE.get(id);
                      if (!archive) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onOpenArchive(id)}
                          aria-label={`${portfolioLabels.archive}: ${archive.heading}, ${archive.count} items`}
                          className="chip"
                        >
                          <ExternalLink size={13} aria-hidden="true" />
                          {archive.trigger}
                        </button>
                      );
                    })}
                  </div>
                ) : null}

                {strip.length ? (
                  <p className="mt-[1.5rem] text-small text-muted">
                    {strip.length} further {strip.length === 1 ? 'piece' : 'pieces'} filed from this
                    project · select any to enlarge.
                  </p>
                ) : null}

                {lead ? quoteBlock : null}
              </motion.div>

              {/* ── The dossier ────────────────────────────────────────────── */}
              {/* One flow, page-wide. Splitting it in two where there is no output column made
                  one screen look like two, with a void under whichever side ran out first. */}
              <motion.div variants={COLUMN} className="min-w-0">
                <h3 id={headingId} className="display text-display-4 break-words text-on-dark">
                  {project.name}
                </h3>

                {/* Some engagements were broader than the single discipline a tile can carry. Where
                    the record states the remit, it is set under the name; the rest print nothing. */}
                {project.scope ? (
                  <p className="mt-[0.7rem] text-body-sm text-on-dark">{project.scope}</p>
                ) : null}

                <p className="lede mt-[1rem] text-muted">{project.summary}</p>

                <dl className="mt-[1.8rem] border-t border-line">
                  {[
                    [portfolioLabels.role, project.role],
                    [portfolioLabels.period, project.period],
                    [portfolioLabels.platforms, project.platforms],
                  ]
                    .filter(([, value]) => Boolean(value))
                    .map(([label, value]) => (
                      <div
                        key={label}
                        className="flex flex-wrap items-baseline gap-x-[0.7rem] border-b border-line py-[0.7rem]"
                      >
                        <dt className="label-caps text-muted">{label}</dt>
                        <dd className="ml-auto min-w-0 text-right text-body-sm text-on-dark">
                          {value}
                        </dd>
                      </div>
                    ))}
                </dl>

                <div className="mt-[2rem] flex flex-wrap gap-x-[0.55rem] gap-y-[0.35rem]">
                  {project.categories.map((id) => (
                    <span key={id} className="label-caps rounded-field border border-line px-[0.5rem] py-[0.25rem] text-accent">
                      {CATEGORY_NAME.get(id) ?? id}
                    </span>
                  ))}
                </div>

                <h4 className="eyebrow mt-[2.2rem]">{portfolioLabels.responsibilities}</h4>
                <ul className="mt-[0.9rem] grid gap-y-[0.55rem]">
                  {project.responsibilities.map((line) => (
                    <li key={line} className={`tick-item ${bulletMeasure} text-body-sm text-muted`}>
                      {line}
                    </li>
                  ))}
                </ul>

                <h4 className="eyebrow mt-[2rem]">{portfolioLabels.deliverables}</h4>
                <ul className="mt-[0.9rem] grid gap-y-[0.55rem]">
                  {project.deliverables.map((line) => (
                    <li key={line} className={`tick-item ${bulletMeasure} text-body-sm text-muted`}>
                      {line}
                    </li>
                  ))}
                </ul>

                {fileResults ? (
                  <>
                    <h4 className="eyebrow mt-[2rem]">{portfolioLabels.results}</h4>
                    <div className="mt-[1rem] grid grid-cols-[repeat(auto-fit,minmax(min(100%,7.5rem),1fr))] gap-[1rem] border-t border-line pt-[1.2rem]">
                      {fileResults.map((result) => (
                        <div key={result.label} className="min-w-0">
                          <p className="display text-metric-sm text-accent">{result.num}</p>
                          <p className="label-caps mt-[0.35rem] break-words text-muted">
                            {result.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Some figures belong to the project rather than to me. Where the record says
                        so, the qualifier is set under the numbers it qualifies. */}
                    {project.resultsNote ? (
                      <p className="mt-[0.9rem] text-small text-muted">{project.resultsNote}</p>
                    ) : null}
                  </>
                ) : unmeasured ? (
                  <p className="mt-[2rem] border-t border-line pt-[1.1rem] text-body-sm text-muted">
                    Measured on participation rather than a headline figure — no number is claimed
                    here that was not reported at the time.
                  </p>
                ) : null}

                {/* Impact stated in words rather than counted. Only the engagements whose record
                    carries it print the block — a project that was never described this way must
                    not grow one to match its neighbours. */}
                {project.impact?.length ? (
                  <>
                    <h4 className="eyebrow mt-[2rem]">{portfolioLabels.impact}</h4>
                    <ul className="mt-[0.9rem] grid gap-y-[0.55rem]">
                      {project.impact.map((line) => (
                        <li key={line} className={`tick-item ${bulletMeasure} text-body-sm text-muted`}>
                          {line}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}

                {!lead ? quoteBlock : null}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

export default ProjectDetail;
