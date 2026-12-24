import Container from '../ui/Container';
import Enter from '../ui/Enter';
import SectionHeading from '../ui/SectionHeading';
import AttributionMark from '../ui/AttributionMark';
import BarList from './BarList';
import CaseStudy from './CaseStudy';
import GrowthPairs from './GrowthPairs';
import {
  attributions,
  cases,
  casesSection,
  growthChart,
  scaleChart,
  scaleMax,
  shipped,
  shippedTotal,
} from '../../data/caseStudies.js';

/** BarList wants a value to scale against and a figure to print; the data keeps them apart. */
const scaleBars = scaleChart.map((item) => ({ label: item.name, value: item.value, display: item.num }));
const outputBars = shipped.map((item) => ({ label: item.label, value: item.count, display: item.count }));

/** The three cross-case figures, set large. Only two of them carry a tag, and the one
    that does not is a count of this page rather than a claim about an engagement. */
const HEADLINE_FIGURES = [
  { num: String(cases.length), label: casesSection.labels.casesCount, attribution: null },
  { num: String(shippedTotal), label: casesSection.labels.total, attribution: 'direct' },
  { num: String(growthChart.length), label: casesSection.labels.growthCount, attribution: 'reported' },
];

/** A chart with its own caption and attribution, so a figure can never arrive bare. */
function Measure({ title, note, attribution, children, className = '' }) {
  return (
    <figure className={`min-w-0 ${className}`.trim()}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-[1rem] gap-y-[0.4rem]">
        <h4 className="eyebrow">{title}</h4>
        <AttributionMark id={attribution} />
      </div>
      <div className="mt-[1.15rem]">{children}</div>
      <figcaption className="mt-[1rem] max-w-[62ch] text-small leading-[1.6] text-muted">{note}</figcaption>
    </figure>
  );
}

/**
 * The written cases and the evidence behind them.
 *
 * The section is built as an argument rather than a gallery: the three tags come
 * first, so by the time a figure appears the reader already knows whether it is the
 * size of a community, a number the engagement reported, or output I can count. Then
 * five dossiers, then the only three cross-case comparisons the data actually
 * supports — and an explicit statement of what is missing.
 *
 * Nothing here stores a number of its own: `caseStudies.js` reads every figure out of
 * the portfolio record or counts it out of the image manifest, which is what keeps a
 * case study and its portfolio tile from ever disagreeing.
 *
 * `App.jsx` no longer mounts this section — it was deleted from the page — but the dossiers,
 * the legend and the three comparisons stay written and the suite still renders them on their
 * own, so the corpus cannot drift from the record while it sits unused.
 */
export function CaseStudies({ onOpenProject, onOpenGallery }) {
  return (
    <section id="cases" aria-labelledby="cases-heading" className="section-pad bg-band">
      <Container>
        <SectionHeading
          headingId="cases-heading"
          lead={casesSection.titleLead}
          accent={casesSection.titleAccent}
          tail={casesSection.titleTail}
          sub={casesSection.sub}
        />

        {/* ── Contents, and the rule for reading everything below ───────── */}
        <div className="section-flow grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.6rem,3vw,2.8rem)] gap-y-[1.7rem] min-[992px]:grid-cols-[minmax(0,8rem)_minmax(0,1fr)]">
          <nav aria-label={casesSection.rail.label} className="min-w-0">
            <p className="eyebrow">{casesSection.rail.label}</p>
            <ol className="mt-[0.9rem] grid gap-y-[0.45rem]">
              {cases.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#case-${item.id}`}
                    className="label-caps inline-flex items-baseline gap-[0.55rem] text-muted transition-colors duration-200 ease-editorial hover:text-accent"
                  >
                    <span className="index-numeral text-[0.9rem]">{String(item.index + 1).padStart(2, '0')}</span>
                    <span className="min-w-0 break-words">{item.name}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 min-[992px]:border-t min-[992px]:border-line min-[992px]:pt-[1.4rem]">
            <p className="max-w-[62ch] text-body-sm leading-[1.65] break-words text-ink">
              {casesSection.legendLead}
            </p>
            <dl className="mt-[1.15rem] grid grid-cols-[minmax(0,1fr)] gap-x-[1.6rem] gap-y-[1rem] min-[620px]:grid-cols-[repeat(3,minmax(0,1fr))]">
              {attributions.map((item) => (
                <div key={item.id} className="min-w-0">
                  <dt>
                    <AttributionMark id={item.id} />
                  </dt>
                  <dd className="mt-[0.45rem] max-w-[40ch] text-small leading-[1.6] break-words text-muted">
                    {item.line}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* ── The five dossiers ─────────────────────────────────────────── */}
        <div className="mt-[2.8rem] grid gap-y-[3.4rem]">
          {cases.map((item) => (
            <CaseStudy
              key={item.id}
              item={item}
              total={cases.length}
              onOpenProject={onOpenProject}
              onOpenGallery={onOpenGallery}
            />
          ))}
        </div>

        {/* ── Results, side by side ────────────────────────────────────── */}
        <div className="mt-[3.4rem] border-t border-line-strong pt-[2.2rem]">
          <Enter as="h3" className="display text-display-4 break-words text-ink">
            {casesSection.measurement.heading}
          </Enter>
          <p className="mt-[0.9rem] max-w-[72ch] text-body leading-[1.72] break-words text-muted">
            {casesSection.measurement.lead}
          </p>

          <div className="mt-[2rem] grid grid-cols-[minmax(0,1fr)] gap-x-[1.4rem] gap-y-[1.6rem] border-y border-line py-[1.6rem] min-[620px]:grid-cols-[repeat(3,minmax(0,1fr))]">
            {HEADLINE_FIGURES.map((figure) => (
              <div key={figure.label} className="min-w-0">
                <p className="display text-metric text-ink">{figure.num}</p>
                <p className="label-caps mt-[0.45rem] max-w-[26ch] break-words text-muted">{figure.label}</p>
                {figure.attribution ? (
                  <p className="mt-[0.45rem]">
                    <AttributionMark id={figure.attribution} />
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-[2.2rem] grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.6rem,3vw,2.8rem)] gap-y-[2.2rem] min-[992px]:grid-cols-12">
            <Measure
              title={casesSection.labels.scale}
              note={casesSection.measurement.scaleNote}
              attribution="community"
              className="min-[992px]:col-span-6"
            >
              <BarList items={scaleBars} max={scaleMax} />
            </Measure>

            <Measure
              title={casesSection.labels.output}
              note={casesSection.measurement.outputNote}
              attribution="direct"
              className="min-[992px]:col-span-6"
            >
              <BarList items={outputBars} />
            </Measure>

            <Measure
              title={casesSection.labels.beforeAfter}
              note={casesSection.indexNote}
              attribution="reported"
              className="min-[992px]:col-span-6"
            >
              <GrowthPairs items={growthChart} />
            </Measure>

            <aside className="min-w-0 min-[992px]:col-span-6">
              <h4 className="eyebrow">{casesSection.methodology.heading}</h4>
              <p className="mt-[0.9rem] max-w-[62ch] text-body-sm leading-[1.7] break-words text-muted">
                {casesSection.methodology.body}
              </p>
              <p className="mt-[1.1rem] max-w-[62ch] border-t border-line pt-[1rem] text-body-sm leading-[1.7] break-words text-ink">
                <span className="label-caps mr-[0.5rem] text-accent">{casesSection.methodology.gapLead}</span>
                {casesSection.methodology.gapBody}
              </p>
            </aside>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CaseStudies;
