import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { categories, portfolioLabels, portfolioSection } from '../../data/projects';
import { DUR, EASE, view } from '../../utils/motion';

/** Two-digit numerals, so 01–11 align in the index. */
const pad = (n) => String(n).padStart(2, '0');

/** Discipline ids are short; the tile prints the name the visitor was promised. */
const CATEGORY_NAME = new Map(categories.map((category) => [category.id, category.name]));

/**
 * The grid rhythm.
 *
 * Six positions cycle and repeat, and every adjacent pair adds up to twelve
 * columns (7+5, 4+8, 6+6), so a filtered result never leaves a hole mid-page. An
 * odd count simply ends on a narrower tile beside whitespace, which is how the
 * spread would have been set anyway.
 *
 * The class strings are written out in full rather than interpolated: Tailwind
 * scans source text, and `col-span-${n}` would compile to nothing at all.
 *
 * `heavy` marks the two positions that run wide enough that a 320px thumbnail
 * would upscale, so those pull the full-size derivative instead — the same file
 * the lightbox loads, so it is already in the cache by then.
 */
const RHYTHM = [
  { col: 'min-[620px]:col-span-2 min-[992px]:col-span-7', frame: 'aspect-[3/2] min-[992px]:aspect-[4/3]', title: 'text-display-5', heavy: true },
  { col: 'min-[620px]:col-span-1 min-[992px]:col-span-5', frame: 'aspect-[3/2] min-[992px]:aspect-[5/6]', title: 'text-title', heavy: false },
  { col: 'min-[620px]:col-span-1 min-[992px]:col-span-4', frame: 'aspect-[3/2] min-[992px]:aspect-[5/6]', title: 'text-title', heavy: false },
  { col: 'min-[620px]:col-span-2 min-[992px]:col-span-8', frame: 'aspect-[3/2] min-[992px]:aspect-[4/3]', title: 'text-display-5', heavy: true },
  { col: 'min-[620px]:col-span-1 min-[992px]:col-span-6', frame: 'aspect-[3/2] min-[992px]:aspect-square', title: 'text-title', heavy: false },
  { col: 'min-[620px]:col-span-1 min-[992px]:col-span-6', frame: 'aspect-[3/2] min-[992px]:aspect-square', title: 'text-title', heavy: false },
];

/** Logo marks are not in the manifest, so their intrinsic size is carried here. */
const MARK_FIT = {
  contain: 'object-contain p-[8%]',
  cover: 'object-cover',
};

/**
 * One project in the index — a section `App.jsx` no longer mounts, so the suite is what renders
 * these tiles today (see `sections/Work.jsx`).
 *
 * A tile is either image-led — it shows a real piece of output from the archive —
 * or mark-led, for the community work that was never exported as files: those get
 * the brand mark set on a paper field with an oversized ghost numeral behind it,
 * which is a composition rather than a placeholder.
 *
 * Everything inside the button is phrasing content. The visible project name is a
 * `span`, and the real heading lives in the detail view this opens — the same
 * division `GalleryTrigger` makes, and for the same reason (HTML forbids a heading
 * inside a button, and the suite checks it).
 */
export function ProjectTile({ project, index, activeCategory, onOpen }) {
  const entry = RHYTHM[index % RHYTHM.length];
  const lead = project.media.find(Boolean) ?? null;
  const hasMotion = project.media.some((item) => item && item.kind === 'motion');
  const source = lead ? (entry.heavy ? lead.full : lead.src) : null;
  const caption = lead ? lead.caption ?? lead.alt : null;
  const fileCount = project.media.filter(Boolean).length;

  const disciplines = project.categories.slice(0, 3).map((id) => ({
    id,
    name: CATEGORY_NAME.get(id) ?? id,
  }));

  return (
    <motion.li
      layout
      data-anim=""
      data-project={project.id}
      initial={{ opacity: 0, y: 14 }}
      /* Each tile watches itself: the grid runs well past a screen, so a single group
         trigger would have the last tiles arriving long after their own entrance had
         finished. Tiles in one row enter together anyway, which is the stagger the
         page needs. `once` means a section never replays as you scroll back. */
      whileInView={{ opacity: 1, y: 0 }}
      viewport={view(0.2)}
      exit={{ opacity: 0, scale: 0.985 }}
      /* Tile and reflow move at one speed, which is what makes choosing a filter read
         as a single re-setting of the page rather than as nine tiles leaving, then nine
         arriving. `layout` is the only thing here that changes a box, and Framer
         measures it without touching document flow, so nothing shifts. */
      transition={{ duration: DUR.enter, ease: EASE, layout: { duration: DUR.enter, ease: EASE } }}
      className={`col-span-full min-w-0 ${entry.col}`.trim()}
    >
      <button
        type="button"
        onClick={() => onOpen(project.id)}
        aria-label={`${portfolioSection.openLabel}: ${project.name} — ${project.role}`}
        className="group block w-full cursor-pointer border-0 bg-transparent p-0 text-left font-[inherit] text-ink"
        data-hover="true"
      >
        <span className="flex items-baseline justify-between gap-[0.8rem] pb-[0.7rem]">
          <span className="index-numeral text-[1.05rem]">{pad(index + 1)}</span>
          <span className="label-caps truncate text-muted">{project.short}</span>
        </span>

        {lead ? (
          <span className={`shot-frame frame block w-full ${entry.frame}`}>
            <img
              src={source}
              alt={lead.alt}
              width={lead.width}
              height={lead.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            {hasMotion ? (
              <span className="label-caps absolute top-[0.7rem] left-[0.7rem] rounded-field bg-solid px-[0.5rem] py-[0.2rem] text-on-dark">
                {portfolioLabels.motion}
              </span>
            ) : null}
            <span className="photo-scrim absolute inset-x-0 bottom-0 flex items-end justify-between gap-[0.6rem] px-[0.9rem] pt-[2.6rem] pb-[0.85rem] opacity-0 transition-opacity duration-500 ease-editorial group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="label-caps text-on-dark">{caption}</span>
              <ArrowUpRight aria-hidden="true" size={16} className="shrink-0 text-on-dark" />
            </span>
          </span>
        ) : (
          <span className={`shot-frame frame flex w-full items-center justify-center p-[clamp(1.5rem,4vw,2.75rem)] ${entry.frame}`}>
            <span
              aria-hidden="true"
              className="index-numeral absolute -right-[0.1em] -bottom-[0.35em] text-[clamp(4.5rem,13vw,8.5rem)] opacity-[0.14]"
            >
              {pad(index + 1)}
            </span>
            <img
              src={project.logo}
              alt={project.logoAlt}
              width={project.logoWidth}
              height={project.logoHeight}
              loading="lazy"
              decoding="async"
              className={`relative max-h-full w-auto max-w-[62%] ${MARK_FIT[project.logoFit] ?? MARK_FIT.contain}`}
            />
            <span className="photo-scrim absolute inset-x-0 bottom-0 flex items-end justify-between gap-[0.6rem] px-[0.9rem] pt-[2.6rem] pb-[0.85rem] opacity-0 transition-opacity duration-500 ease-editorial group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="label-caps text-on-dark">{project.platforms}</span>
              <ArrowUpRight aria-hidden="true" size={16} className="shrink-0 text-on-dark" />
            </span>
          </span>
        )}

        <span className={`display mt-[1.05rem] block break-words text-ink ${entry.title}`}>
          {project.name}
        </span>

        <span className="mt-[0.5rem] block max-w-[46ch] text-body-sm leading-[1.65] break-words text-muted">
          {project.summary}
        </span>

        <span className="mt-[0.8rem] flex flex-wrap items-baseline gap-x-[0.55rem] gap-y-[0.25rem]">
          {disciplines.map((item) => (
            <span
              key={item.id}
              className={`label-caps ${item.id === activeCategory ? 'text-accent' : 'text-muted'}`}
            >
              {item.name}
            </span>
          ))}
          {project.categories.length > 3 ? (
            <span aria-hidden="true" className="label-caps text-muted">
              +{project.categories.length - 3}
            </span>
          ) : null}
          {lead ? (
            <span className="label-caps ml-auto text-muted">
              {fileCount} {fileCount === 1 ? 'file' : 'files'}
            </span>
          ) : null}
        </span>
      </button>
    </motion.li>
  );
}

export default ProjectTile;
