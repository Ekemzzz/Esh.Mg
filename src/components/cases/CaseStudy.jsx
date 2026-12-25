import { ArrowUpRight, ExternalLink } from 'lucide-react';
import Enter from '../ui/Enter';
import AttributionMark from '../ui/AttributionMark';
import BarList from './BarList';
import { galleries } from '../../data/galleries.js';
import { casesSection, laosMilestones, laosOutput, laosSpan, laosTotal } from '../../data/caseStudies.js';

/** The archive a case can point at, with the count the manifest reports. */
const ARCHIVE = new Map(galleries.map((gallery) => [gallery.id, gallery]));

/** One labelled block of the dossier: an eyebrow, then a ruled list. */
function Field({ title, items, className = '' }) {
  return (
    <div className={className}>
      <h4 className="eyebrow">{title}</h4>
      <ul className="mt-[0.85rem] grid gap-y-[0.5rem]">
        {items.map((line) => (
          <li key={line} className="tick-item max-w-[54ch] text-body-sm leading-[1.6] text-muted">
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * One written case study.
 *
 * The order is the argument: what was achieved, then the situation it happened in,
 * then how it was planned and run, then what it taught me. Every figure carries an
 * attribution mark because a community’s size and a deliverable I produced are not
 * the same kind of fact, and a reader is entitled to know which is which.
 *
 * Only LAOS has files whose names carry the day they were made, so only LAOS gets a
 * dated production timeline. The others print the sequence of work — the order the
 * engagement ran — without attaching dates that were never recorded.
 */
export function CaseStudy({ item, total, onOpenProject, onOpenGallery }) {
  const months = laosOutput.map((month) => ({ label: month.label, value: month.count }));

  return (
    <article id={`case-${item.id}`} data-case={item.id} className="border-t border-line pt-[2.3rem]">
      {/* ── Masthead ─────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-start gap-x-[1.4rem] gap-y-[1.1rem]">
        <span className="index-numeral text-[2.6rem] max-[620px]:text-[2.1rem]">
          {String(item.index + 1).padStart(2, '0')}
          <span className="text-[1.35rem] text-muted">/{String(total).padStart(2, '0')}</span>
        </span>
        <div className="min-w-0 flex-1">
          <Enter as="h3" className="display text-display-4 break-words text-ink">{item.name}</Enter>
          <p className="label-caps mt-[0.6rem] leading-[1.9] break-words text-muted">
            {item.industry}
            <span className="mx-[0.5rem] text-accent"> · </span>
            {item.role}
            <span className="mx-[0.5rem] text-accent"> · </span>
            {item.period}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenProject(item.id)}
          className="chip shrink-0"
        >
          {casesSection.labels.openCase}
          <ArrowUpRight size={13} aria-hidden="true" />
        </button>
      </div>

      {/* ── Results, set large ───────────────────────────────────────────── */}
      <h4 className="eyebrow mt-[1.9rem]">{casesSection.labels.results}</h4>
      <Enter
        as="div"
        delay={0.05}
        className="mt-[0.9rem] grid grid-cols-2 gap-x-[1.2rem] gap-y-[1.6rem] border-y border-line py-[1.5rem] min-[620px]:grid-cols-4"
      >
        {item.results.map((result) => (
          <div key={result.label} className="min-w-0">
            <p className="display text-metric text-ink">{result.num}</p>
            <p className="label-caps mt-[0.4rem] break-words text-muted">{result.label}</p>
            <p className="mt-[0.45rem]">
              <AttributionMark id={result.attribution} />
            </p>
          </div>
        ))}
      </Enter>

      {/* ── The dossier ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.6rem,3vw,2.8rem)] gap-y-[1.9rem] mt-[2.1rem] min-[992px]:grid-cols-12">
        <div className="min-w-0 min-[992px]:col-span-7">
          <h4 className="eyebrow">{casesSection.labels.background}</h4>
          <p className="mt-[0.85rem] max-w-[66ch] text-body leading-[1.72] break-words text-muted">
            {item.background}
          </p>
        </div>

        <Field
          title={casesSection.labels.objectives}
          items={item.objectives}
          className="min-w-0 min-[992px]:col-span-5"
        />

        <Field
          title={casesSection.labels.challenges}
          items={item.challenges}
          className="min-w-0 min-[992px]:col-span-6"
        />

        <Field
          title={casesSection.labels.strategy}
          items={item.strategy}
          className="min-w-0 min-[992px]:col-span-6"
        />

        {/* Execution reads as a spine: the order the work actually ran. */}
        <div className="min-w-0 min-[992px]:col-span-7">
          <h4 className="eyebrow">{casesSection.labels.execution}</h4>
          <ol className="mt-[0.95rem] grid gap-y-[1.05rem] border-l border-line pl-[1.25rem]">
            {item.execution.map((line) => (
              <li key={line} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-[0.55rem] -left-[calc(1.25rem_+_3px)] h-[7px] w-[7px] rounded-pill border border-solid bg-solid"
                />
                <p className="max-w-[58ch] text-body-sm leading-[1.6] text-ink/90">{line}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="min-w-0 min-[992px]:col-span-5">
          <h4 className="eyebrow">{casesSection.labels.tools}</h4>
          <ul className="mt-[0.9rem] flex flex-wrap gap-[0.4rem]">
            {item.tools.map((tool) => (
              <li
                key={tool}
                className="label-caps rounded-field border border-line bg-surface px-[0.55rem] py-[0.3rem] text-accent"
              >
                {tool}
              </li>
            ))}
          </ul>

          {item.archives.length ? (
            <div className="mt-[1.1rem] flex flex-wrap gap-[0.4rem]">
              {item.archives.map((archiveId) => {
                const archive = ARCHIVE.get(archiveId);
                if (!archive) return null;
                return (
                  <button
                    key={archiveId}
                    type="button"
                    onClick={() => onOpenGallery(archiveId)}
                    className="chip"
                  >
                    <ExternalLink size={13} aria-hidden="true" />
                    {archive.trigger}
                    <span data-count="true">{archive.count}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="mt-[1.1rem] max-w-[40ch] text-small leading-[1.6] text-muted">
              No exported files from this one — the work ran inside the channels, so the archive is
              the community itself.
            </p>
          )}

          <p className="mt-[1.3rem] max-w-[46ch] text-small leading-[1.6] break-words text-muted">
            {item.evidence}
          </p>
        </div>

        {/* ── The dated record, where one exists ────────────────────────── */}
        {item.dated ? (
          <>
            <figure className="min-w-0 border-t border-line pt-[1.4rem] min-[992px]:col-span-7">
              <h4 className="eyebrow">{casesSection.labels.timeline}</h4>
              <BarList items={months} max={laosSpan.peakCount} className="mt-[1.1rem]" />
              <figcaption className="mt-[1rem] text-small leading-[1.6] text-muted">
                Designed files per month, {laosSpan.first} to {laosSpan.last}. {laosSpan.months} of the{' '}
                {laosSpan.calendar} months produced a dated file; peak was {laosSpan.peak}. Only{' '}
                {laosSpan.stamped} of the {laosTotal} LAOS files carry the day in their own name, so
                this is those {laosSpan.stamped} — a floor on the output, not the whole of it.
              </figcaption>
            </figure>

            <div className="min-w-0 min-[992px]:col-span-5">
              <h4 className="eyebrow">{casesSection.labels.milestones}</h4>
              <ol className="mt-[0.95rem] grid gap-y-[1.05rem] border-l border-line pl-[1.25rem]">
                {laosMilestones.map((moment) => (
                  <li key={`${moment.key}-${moment.label}`} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-[0.5rem] -left-[calc(1.25rem_+_3px)] h-[7px] w-[7px] rounded-pill border border-line bg-paper"
                    />
                    <p className="label-caps text-accent">{moment.when}</p>
                    <p className="mt-[0.2rem] text-body-sm text-ink">{moment.label}</p>
                    <p className="mt-[0.15rem] text-small text-muted">{moment.note}</p>
                  </li>
                ))}
              </ol>
            </div>
          </>
        ) : null}

        {/* ── Before / after, where a baseline was reported ─────────────── */}
        {item.growth ? (
          <div className="min-w-0 border-t border-line pt-[1.4rem] min-[992px]:col-span-6">
            <h4 className="eyebrow">{casesSection.labels.beforeAfter}</h4>
            <p className="mt-[0.8rem] flex flex-wrap items-baseline gap-x-[0.7rem]">
              <span className="display text-metric text-ink">{item.growth.from}</span>
              <span aria-hidden="true" className="text-accent">
                →
              </span>
              <span className="display text-metric text-accent">{item.growth.to}</span>
              <span className="label-caps text-muted">indexed, +{item.growth.as} reported</span>
            </p>
          </div>
        ) : null}

        {/* ── Lesson ────────────────────────────────────────────────────── */}
        <aside className="min-w-0 border-t border-line pt-[1.4rem] min-[992px]:col-span-6">
          <h4 className="eyebrow">{casesSection.labels.lesson}</h4>
          <Enter as="p" className="display mt-[0.8rem] max-w-[52ch] text-display-5 leading-[1.35] break-words text-ink italic">
            {item.lesson}
          </Enter>
        </aside>
      </div>
    </article>
  );
}

export default CaseStudy;
