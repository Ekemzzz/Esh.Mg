import { Download } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';
import Enter from '../ui/Enter';
import SectionHeading from '../ui/SectionHeading';
import { cvUrl } from '../../data/links';
import {
  cvExperience,
  cvFile,
  cvHeader,
  cvPlatforms,
  cvSection,
  cvSkills,
  cvSummary,
} from '../../data/cv';

const { labels } = cvSection;

/** One block inside the sheet: a small-caps title and a rule, the way the PDF sets them. */
function Block({ title, children }) {
  return (
    <div className="mt-[1.7rem] border-t border-line pt-[1.2rem]">
      <h3 className="eyebrow font-sans">{title}</h3>
      <div className="mt-[0.8rem]">{children}</div>
    </div>
  );
}

/**
 * The CV, printed on the page.
 *
 * The page no longer mounts this (see App.jsx): the résumé is reached by downloading it, from the header's
 * item or the link under the hero's metrics. The component stays because `smoke.mjs` renders it on its own
 * — that render is where the download is held to the record — and because the sheet is one edit away from
 * coming back. Nothing on the page links to `#cv`, and `pageSections` dropped its footer route with it.
 *
 * The download is the action this section exists for, so it sits above the document
 * rather than at the end of it. The `download` attribute is what makes the difference
 * between a link and a download: without it the browser opens the PDF in the tab and
 * leaves the visitor with no file, and the attribute also renames the underscored path
 * on disk to something a recruiter will find again.
 *
 * The sheet runs the full width of the shell. It used to sit in a column beside an aside that
 * described the file and reconciled the page with the record; that aside is gone, and a second
 * track kept for it would have left the document narrower than the rest of the page with nothing
 * in the space. What the aside carried that the rest of the section still says is the file's own
 * facts — format, length, size and date — which the row under the button prints. The length is
 * pluralised there because the document is now two pages; a hard-coded "page" would read as "2 page".
 */
export function CV() {
  return (
    <section id="cv" aria-labelledby="cv-heading" className="section-pad">
      <Container>
        <SectionHeading
          headingId="cv-heading"
          lead={cvSection.titleLead}
          accent={cvSection.titleAccent}
          tail={cvSection.titleTail}
          sub={cvSection.sub}
        />

        {/* ── The action, before the document ─────────────────────────────── */}
        <div className="mt-[2.4rem] flex flex-wrap items-center gap-x-[1.2rem] gap-y-[0.9rem]">
          <Button variant="primary" href={cvUrl} download={cvFile.filename}>
            {cvFile.label}
            <Download size={15} aria-hidden="true" />
          </Button>
          <p className="label-caps break-words text-muted">
            {cvFile.format} · {cvFile.pages} {cvFile.pages === 1 ? 'page' : 'pages'} ·{' '}
            {(cvFile.bytes / 1024).toFixed(0)} kB · {cvFile.updated}
          </p>
        </div>

        <div className="section-flow mt-[2.6rem]">
          {/* ── The sheet ──────────────────────────────────────────────────── */}
          <Enter
            as="article"
            className="min-w-0 border border-line bg-paper px-[clamp(1.4rem,4vw,2.6rem)] py-[clamp(1.6rem,4vw,2.6rem)]"
          >
            <header>
              <h3 className="display text-display-4 break-words text-ink">{cvHeader.name}</h3>
              <p className="label-caps mt-[0.4rem] break-words text-accent">{cvHeader.title}</p>
              <p className="mt-[0.8rem] text-small leading-[1.7] break-words text-muted">
                {cvHeader.contact.join('  ·  ')}
              </p>
            </header>

            <Block title={labels.summary}>
              <p className="max-w-[74ch] text-body-sm leading-[1.75] text-muted">{cvSummary}</p>
            </Block>

            <Block title={labels.skills}>
              <ul className="grid gap-y-[0.45rem] min-[620px]:grid-cols-[repeat(2,minmax(0,1fr))] min-[620px]:gap-x-[1.6rem]">
                {cvSkills.map((skill) => (
                  <li key={skill} className="tick-item max-w-[44ch] text-body-sm leading-[1.6] text-muted">
                    {skill}
                  </li>
                ))}
              </ul>
            </Block>

            <Block title={labels.experience}>
              <ol className="grid gap-y-[1.4rem]">
                {cvExperience.map((entry) => (
                  <li key={entry.id} className="min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-[1rem] gap-y-[0.2rem]">
                      <p className="text-body-sm font-semibold break-words text-ink">
                        {entry.org}{' '}
                        <span className="label-caps font-normal text-muted">({entry.platforms})</span>
                      </p>
                      <p className="label-caps shrink-0 text-muted">{entry.period}</p>
                    </div>
                    <p className="label-caps mt-[0.25rem] break-words text-accent">{entry.role}</p>
                    <ul className="mt-[0.55rem] grid gap-y-[0.35rem]">
                      {entry.points.map((point) => (
                        <li key={point} className="tick-item max-w-[70ch] text-small leading-[1.65] text-muted">
                          {point}
                        </li>
                      ))}
                    </ul>
                    {/* Where the CV merges two engagements, point at both anchors — the
                        timeline keeps them as a single row, which carries both. */}
                    {entry.grouped ? (
                      <p className="mt-[0.5rem] text-small leading-[1.6] text-muted">
                        {labels.grouped}:{' '}
                        {entry.grouped.map((item, i) => (
                          <span key={item.id}>
                            {i ? ' · ' : ''}
                            <a href={`#engagement-${item.id}`} className="text-accent no-underline hover:underline">
                              {item.name}
                            </a>
                          </span>
                        ))}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </Block>

            <Block title={labels.platforms}>
              <p className="text-body-sm leading-[1.7] text-muted">
                <span className="label-caps mr-[0.4rem] text-muted">Platforms:</span>
                {cvPlatforms.join(' | ')}
              </p>
            </Block>
          </Enter>
        </div>
      </Container>
    </section>
  );
}

export default CV;
