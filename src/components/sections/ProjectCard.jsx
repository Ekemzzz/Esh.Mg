import Reveal from '../ui/Reveal';
import { Calendar } from 'lucide-react';

/**
 * Logo tile treatments. The pre-migration sheet carried seven near-identical
 * `.work-icon.*-logo` classes; the only real difference was whether the mark sat
 * inside a padded white tile (`contain`) or filled a clipped one (`cover`), so it
 * becomes a data field on the project instead of a class per brand.
 */
const LOGO_FIT = {
  contain: {
    tile: 'p-[6px]',
    img: 'rounded-tile object-contain',
  },
  cover: {
    tile: 'overflow-hidden items-center justify-center',
    img: 'rounded-tile object-cover',
  },
};

const STATUS_TONE = {
  past: 'border-line text-muted',
};

function ResultBox({ num, label }) {
  return (
    <div className="result-box min-w-0 border border-line bg-paper px-[0.4rem] py-[0.8rem] text-center">
      <p className="display text-display-5 text-accent">{num}</p>
      <p className="mt-[0.3rem] text-label-xs break-words uppercase text-muted">{label}</p>
    </div>
  );
}

/** One case study: logo, status pill, role, description, three result boxes, footer. */
export function ProjectCard({ name, logo, logoAlt, logoFit, role, desc, results, period, platforms, status }) {
  const fit = LOGO_FIT[logoFit] ?? LOGO_FIT.cover;

  return (
    <Reveal
      data-hover="true"
      className="panel lift flex min-w-0 flex-col overflow-hidden"
    >
      <div className="flex items-start gap-[clamp(0.7rem,1.4vw,1rem)] p-[clamp(1.2rem,2vw,1.7rem)_clamp(1.2rem,2vw,1.7rem)_1rem]">
        <div className={`flex h-[52px] w-[52px] shrink-0 rounded-tile bg-paper ${fit.tile}`}>
          <img
            src={logo}
            alt={logoAlt}
            loading="lazy"
            decoding="async"
            className={`block h-full w-full ${fit.img}`}
          />
        </div>
        <div className="min-w-0 flex-1">
          <span
            className={`mb-2 inline-flex items-center gap-[0.3rem] rounded-field border px-[10px] py-[3px] text-label-xs uppercase ${
              STATUS_TONE[status?.tone] ?? STATUS_TONE.past
            }`}
          >
            {status?.label}
          </span>
          <h3 className="break-words text-title text-ink">{name}</h3>
          <p className="eyebrow mt-[0.3rem]">{role}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-[0_clamp(1.2rem,2vw,1.7rem)_1.5rem]">
        <p className="mb-[1.2rem] text-body-sm leading-[1.7] text-muted">{desc}</p>
        <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[clamp(0.4rem,1vw,0.6rem)] max-[560px]:grid-cols-2 max-[560px]:gap-2 max-[560px]:[&>.result-box:nth-child(3):last-child]:col-span-2">
          {results.map((result) => (
            <ResultBox key={result.label} {...result} />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-[0.8rem] gap-y-[0.3rem] border-t border-line p-[1rem_clamp(1.2rem,2vw,1.7rem)]">
        <span className="flex items-center gap-1.5 text-label-xs text-muted">
          <Calendar size={13} aria-hidden="true" />
          {period}
        </span>
        <span className="text-label-xs text-muted">{platforms}</span>
      </div>
    </Reveal>
  );
}

export default ProjectCard;
