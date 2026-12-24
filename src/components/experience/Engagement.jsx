import { ArrowUpRight } from 'lucide-react';
import Enter from '../ui/Enter';
import { experienceSection } from '../../data/experience.js';

const { labels } = experienceSection;

/**
 * One dated engagement: who, as what, on which channels, and what the work was. The route
 * into the evidence stays at the bottom — one project file for every community the row covers.
 *
 * The years ride the organisation's own line instead of standing in a left gutter, because
 * the rows are set two across on a wide screen: a gutter would cost each column a tenth of
 * its measure, and a date belongs to the name it dates either way.
 *
 * The row is a flex column that fills its grid cell, and the hand-off chips are pinned to the
 * bottom of it. Two rows beside each other rarely hold the same number of bullets, and the
 * chips are the last thing in both — left to follow the text, the shorter entry's pair sat
 * several lines above its neighbour's.
 */
export function Engagement({ row, onOpenProject }) {
  const extraAnchors = row.files.filter((file) => file.id !== row.id);

  return (
    <article
      id={`engagement-${row.id}`}
      data-engagement={row.id}
      className="relative flex flex-1 flex-col border-t border-line pt-[1.9rem]"
    >
      {/* The CV lists Dinari and Dexari as a single line and links both names here, so
          both anchors have to exist even though the row is one entry. */}
      {extraAnchors.map((file) => (
        <span key={file.id} id={`engagement-${file.id}`} className="absolute -top-px left-0" aria-hidden="true" />
      ))}

      <div className="flex min-w-0 flex-1 flex-col">
        <Enter as="h3" className="display break-words text-display-4 text-ink">
          {row.org}
          <span className="text-display-5 ml-[0.85rem] whitespace-nowrap text-muted">{row.periodLabel}</span>
        </Enter>
        <p className="label-caps mt-[0.55rem] break-words text-ink">{row.title}</p>
        <p className="mt-[0.4rem] max-w-[52ch] break-words text-[0.68rem] leading-[1.55] text-muted">
          {row.platforms}
        </p>

        <Enter as="ul" className="mt-[1.7rem] grid gap-y-[0.5rem]" delay={0.04}>
          {row.bullets.map((line) => (
            <li key={line} className="tick-item max-w-[68ch] text-body-sm leading-[1.6] text-muted">
              {line}
            </li>
          ))}
        </Enter>

        {/* The route into the evidence, kept at the foot of the entry — and held there, so a pair of
            rows lines its chips up whether or not they run to the same number of lines. `pt` is the
            minimum gap; `mt-auto` takes the surplus. */}
        <div className="mt-auto flex flex-wrap items-center gap-[0.5rem] pt-[1.5rem]">
          {row.files.map((file) => (
            <button key={file.id} type="button" onClick={() => onOpenProject(file.id)} className="chip">
              {row.files.length > 1 ? `${labels.projectFile} · ${file.name}` : labels.projectFile}
              <ArrowUpRight size={13} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

export default Engagement;
