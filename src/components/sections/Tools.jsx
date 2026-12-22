import Reveal from '../ui/Reveal';
import BrandIcon from '../ui/BrandIcon';
import SectionHeading from '../ui/SectionHeading';
import Container from '../ui/Container';
import { toolsSection } from '../../data/site';
import { tools } from '../../data/tools';

/**
 * Seven brand tiles. The flex-basis arithmetic is the legacy one — each row
 * subtracts its share of the 1.4rem (or 1.8rem at ≥992px) gap so the tiles
 * land on clean 2 / 3 / 4 columns while staying centred.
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

        <div className="section-flow mx-auto flex max-w-mid flex-wrap justify-center gap-[1.4rem] min-[992px]:max-w-strip min-[992px]:gap-[1.8rem]">
          {tools.map((tool) => (
            <Reveal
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
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Tools;
