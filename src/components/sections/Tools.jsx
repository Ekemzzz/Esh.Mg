import Reveal from '../ui/Reveal';
import BrandIcon from '../ui/BrandIcon';
import SectionHeading from '../ui/SectionHeading';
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
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          headingId="tools-heading"
          lead={toolsSection.titleLead}
          accent={toolsSection.titleAccent}
          tail={toolsSection.titleTail}
        />

        <div className="mx-auto mt-12 flex max-w-[960px] flex-wrap justify-center gap-[1.4rem] min-[992px]:max-w-[1000px] min-[992px]:gap-[1.8rem]">
          {tools.map((tool) => (
            <Reveal
              as="div"
              key={tool.name}
              data-hover="true"
              className="group box-border min-w-0 shrink-0 grow-0 basis-[calc(50%_-_0.7rem)] rounded-[14px] border border-line bg-surface p-[1.4rem_0.9rem] text-center transition-[border-color,background,transform,box-shadow] duration-[250ms] hover:-translate-y-[4px] hover:border-accent hover:bg-surface-accent hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)] min-[561px]:basis-[calc(33.333%_-_0.95rem)] min-[992px]:basis-[calc(25%_-_1.35rem)] min-[992px]:p-[1.8rem_1rem]"
            >
              <BrandIcon
                name={tool.brand}
                size={27}
                className="mx-auto block size-[1.7rem] mb-[0.6rem] text-accent transition-transform duration-[250ms] group-hover:scale-110 min-[992px]:size-[2rem] min-[992px]:mb-[0.7rem]"
              />
              <span className="block text-[0.85rem] font-semibold text-ink min-[992px]:text-[0.92rem]">
                {tool.name}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Tools;
