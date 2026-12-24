import Enter, { EnterGroup, EnterItem } from '../ui/Enter';
import BrandIcon from '../ui/BrandIcon';
import SectionHeading from '../ui/SectionHeading';
import Container from '../ui/Container';
import { toolsSection } from '../../data/site';
import { evidenceLegend, toolGroups, tools, toolsLedger } from '../../data/tools';

/**
 * `stated` is the only row set in italic, because it is the only claim with no artefact
 * behind it — it should read as the odd one out, not as a fourth equal badge. The mark is
 * typographic rather than a lighter colour: `--color-faint` is 3.6:1 and reserved in
 * tokens.css for placeholders, so nothing a reader has to decode is allowed to use it.
 */
const EVIDENCE = {
  record: 'text-muted',
  repo: 'text-muted',
  stated: 'italic text-muted',
};

const NAMED = new Map(evidenceLegend.map((item) => [item.id, item.name]));

/**
 * The flex-basis arithmetic is the legacy one — each row subtracts its share of the
 * 1.4rem (or 1.8rem at ≥992px) gap so the tiles land on clean 2 / 3 / 4 columns while
 * staying centred.
 *
 * The tiles are one strip and one idea, so the group carries the cadence rather than
 * sixteen independent observers agreeing on it by luck.
 */
function PlatformTiles() {
  return (
    <EnterGroup
      as="div"
      step={0.045}
      className="section-flow mx-auto flex max-w-mid flex-wrap justify-center gap-[1.4rem] min-[992px]:max-w-strip min-[992px]:gap-[1.8rem]"
    >
      {tools.map((tool) => (
        <EnterItem
          as="div"
          key={tool.name}
          data-hover="true"
          className="group panel lift box-border min-w-0 shrink-0 grow-0 basis-[calc(50%_-_0.7rem)] p-[1.4rem_0.9rem] text-center hover:bg-surface-tint min-[561px]:basis-[calc(33.333%_-_0.95rem)] min-[992px]:basis-[calc(25%_-_1.35rem)] min-[992px]:p-[1.8rem_1rem]"
        >
          <BrandIcon
            name={tool.brand}
            size={27}
            className="mx-auto block size-[1.7rem] mb-[0.6rem] text-accent transition-transform duration-[250ms] ease-editorial group-hover:scale-110 min-[992px]:size-[2rem] min-[992px]:mb-[0.7rem]"
          />
          <span className="block text-body-sm font-semibold text-ink min-[992px]:text-body">
            {tool.name}
          </span>
        </EnterItem>
      ))}
    </EnterGroup>
  );
}

/**
 * One group of instruments. Set as a ruled ledger rather than cards: a tool list is
 * read down the page, and the only thing worth elevating is the name.
 */
function ToolGroup({ group }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.4rem,3vw,2.6rem)] gap-y-[1rem] border-t border-line pt-[1.5rem] min-[768px]:grid-cols-[minmax(0,10.5rem)_minmax(0,1fr)]">
      <div className="min-w-0">
        <Enter as="h3" className="display text-display-5 break-words text-ink">{group.name}</Enter>
        <p className="mt-[0.5rem] max-w-[34ch] text-small leading-[1.6] text-muted">{group.line}</p>
      </div>

      <ul className="min-w-0 grid gap-y-[1.05rem]">
        {group.items.map((item) => (
          <li key={item.name} className="flex flex-wrap items-baseline gap-x-[0.9rem] gap-y-[0.2rem]">
            <span className="display text-[1.28rem] leading-none break-words text-ink">{item.name}</span>
            <span className="min-w-0 flex-1 text-body-sm leading-[1.6] text-muted">{item.note}</span>
            <span className={`label-caps shrink-0 ${EVIDENCE[item.evidence] ?? EVIDENCE.record}`}>
              {NAMED.get(item.evidence) ?? item.evidence}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Tools & platforms, in two tiers.
 *
 * The tiles answer the question a client asks first — where do you work. The ledger
 * answers the harder one, and the one a portfolio normally fudges: what do you make it
 * with, and how do you know. Every line states where its claim came from, so the list
 * can be audited rather than trusted.
 */
export function Tools() {
  return (
    <section id="tools" aria-labelledby="tools-heading" className="section-pad">
      <Container>
        <SectionHeading
          headingId="tools-heading"
          lead={toolsSection.titleLead}
          accent={toolsSection.titleAccent}
          tail={toolsSection.titleTail}
        />

        <Enter as="p" className="mt-[2.4rem] max-w-[62ch] text-body-sm leading-[1.7] text-muted">
          {toolsLedger.platformsLead}
        </Enter>

        <div className="mt-[1.8rem]">
          <PlatformTiles />
        </div>

        <div className="mt-[3.4rem]">
          <h3 className="text-display-4 break-words text-ink">{toolsLedger.instrumentsLead}</h3>

          <p className="mt-[0.9rem] text-small leading-[1.6] text-muted">{toolsLedger.evidenceLead}</p>

          <dl className="mt-[1rem] grid gap-x-[clamp(1.2rem,3vw,2.2rem)] gap-y-[0.55rem] min-[620px]:grid-cols-[repeat(2,minmax(0,1fr))]">
            {evidenceLegend.map((item) => (
              <div key={item.id} className="flex min-w-0 items-baseline gap-[0.6rem]">
                <dt className={`label-caps shrink-0 ${EVIDENCE[item.id]}`}>{item.name}</dt>
                <dd className="min-w-0 flex-1 text-small leading-[1.55] text-muted">{item.line}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-[2.4rem] grid gap-y-[1.5rem]">
            {toolGroups.map((group) => (
              <ToolGroup key={group.id} group={group} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Tools;
