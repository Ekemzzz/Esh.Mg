import Enter, { EnterGroup, EnterItem } from '../ui/Enter';
import BrandIcon from '../ui/BrandIcon';
import SectionHeading from '../ui/SectionHeading';
import Container from '../ui/Container';
import { toolsSection } from '../../data/site';
import { tools, toolsLedger } from '../../data/tools';

/**
 * The flex-basis arithmetic is the legacy one — each row subtracts its share of the
 * 1.4rem (or 1.8rem at ≥992px) gap so the tiles land on clean 2 / 3 / 4 columns while
 * staying centred.
 *
 * The tiles are one strip and one idea, so the group carries the cadence rather than
 * seven independent observers agreeing on it by luck.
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
 * Tools & platforms, in one tier now.
 *
 * The tiles answer the question a client asks first — where do you work. The tier that used
 * to sit under them said what the work is made with and marked every row with how its claim
 * could be checked; it is unmounted, and its rows stay in `data/tools.js` as the account of
 * which of those claims the site can still evidence.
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

        {/* No measure cap on the lead. It ran to 62ch — under half the shell — and the space it
            left over on the right is what read as a line breaking early. The sentence holds one
            line at desktop widths; `text-balance` is what turns the second case into two even
            lines instead of one word trailing at the end. The shell is the widest box the house
            gives a paragraph, so there is nothing further left to widen. */}
        <Enter as="p" className="mt-[2.4rem] text-balance text-body-sm leading-[1.7] text-muted">
          {toolsLedger.platformsLead}
        </Enter>

        <div className="mt-[1.8rem]">
          <PlatformTiles />
        </div>
      </Container>
    </section>
  );
}

export default Tools;
