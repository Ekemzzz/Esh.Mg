import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Engagement from './Engagement';
import { dated, experienceSection } from '../../data/experience.js';

/**
 * The experience timeline.
 *
 * This is where the nav's Work item lands and where the hero's first button sends you — the
 * portfolio index it used to share that chapter with is no longer mounted — so the
 * `experience` id carries a nav dependency.
 *
 * Five engagements, stated in `experience.js`, set two across on a wide screen. Each row links
 * back to the record it belongs to; the scale, the bars, the legend, the undated design register
 * and the explanatory copy are no longer printed, so the rows sit under the section's own heading
 * with nothing beneath them.
 *
 * These rows and the CV section below them now carry the same wording, sentence for sentence: the CV
 * used to print the downloadable document's shorter lines, which made this section the second voice.
 * Where a title is wider than the one the project record uses, that is still held in the data, and
 * the two files stay separate on purpose — the duplication is deliberate, so editing one will not
 * move the other.
 */
export function Experience({ onOpenProject }) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      /* Tighter than `section-pad` above, because Services ends on a rule and the two read as one
         run — the pad measures to a heading rather than to a row. Below it pays nothing: the foot
         that used to fill that band is gone, and a pad on each side of the boundary left the
         archive's heading answering the last chip across a void, so the whole gap belongs to
         `ContentShowcase` now. */
      className="section-pad pt-[clamp(2.6rem,4.5vw,3.75rem)] pb-0"
    >
      <Container>
        {/* Headed the way the Services index above it is — same display line, the italic
            accent on the second word, the hairline underneath — because the two sections run
            straight into each other and their openers have to be the same object. The h2 is
            also what names the landmark and holds the outline above the h3 rows. */}
        <SectionHeading
          headingId="experience-heading"
          lead={experienceSection.titleLead}
          accent={experienceSection.titleAccent}
          tail={experienceSection.titleTail}
        />

        <div>
          {/* Two across once the shell is wide enough for two readable measures side by side.
              A single column left the right half of every row empty, because each bullet line
              is capped at 68ch for legibility — pairing the rows spends that space instead of
              widening the line. Below 1180px the columns would fall under one measure each,
              so the list goes back to one entry deep. */}
          <ol className="grid gap-y-[2.5rem] min-[1180px]:grid-cols-2 min-[1180px]:gap-x-[clamp(2.5rem,5vw,4.5rem)]">
            {dated.map((row) => (
              /* The cell is a flex container rather than a plain block so the entry inside it
                 stretches to the cell's height by definition instead of by percentage
                 resolution — that is what lets a row's chips sit on the cell floor and line up
                 with the row beside them. */
              <li key={row.id} className="flex min-w-0">
                <Engagement row={row} onOpenProject={onOpenProject} />
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

export default Experience;
