import Reveal from '../ui/Reveal';
import { Calendar } from 'lucide-react';

/**
 * Logo tile treatments. The legacy sheet carried seven near-identical
 * `.work-icon.*-logo` classes; the only real difference was whether the mark sat
 * inside a padded white tile (`contain`) or filled a clipped one (`cover`), so it
 * becomes a data field on the project instead of a class per brand.
 */
const LOGO_FIT = {
  contain: {
    tile: 'p-[6px]',
    img: 'rounded-lg object-contain',
  },
  cover: {
    tile: 'overflow-hidden items-center justify-center',
    img: 'rounded-[14px] object-cover',
  },
};

const STATUS_TONE = {
  past: 'border-[rgba(100,116,139,0.2)] bg-[rgba(100,116,139,0.12)] text-muted',
};

function ResultBox({ num, label }) {
  return (
    <div className="result-box min-w-0 rounded-lg border border-[rgba(79,139,255,0.1)] bg-[rgba(79,139,255,0.06)] px-[0.4rem] py-[0.65rem] text-center">
      <p className="text-result font-extrabold text-accent">{num}</p>
      <p className="text-label-sm break-words uppercase tracking-[0.04em] text-muted">{label}</p>
    </div>
  );
}

/** One case study: logo, status pill, role, description, three result boxes, footer. */
export function ProjectCard({ name, logo, logoAlt, logoFit, role, desc, results, period, platforms, status }) {
  const fit = LOGO_FIT[logoFit] ?? LOGO_FIT.cover;

  return (
    <Reveal
      data-hover="true"
      className="flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-line bg-surface transition-[border-color,transform] duration-[250ms] hover:-translate-y-[5px] hover:border-accent"
    >
      <div className="flex items-start gap-[clamp(0.7rem,1.4vw,1rem)] p-[clamp(1.1rem,2vw,1.6rem)_clamp(1.1rem,2vw,1.6rem)_1rem]">
        <div className={`flex h-[52px] w-[52px] shrink-0 rounded-[14px] bg-white ${fit.tile}`}>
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
            className={`mb-2 inline-flex items-center gap-[0.3rem] rounded-full border px-[10px] py-[3px] text-[0.65rem] font-bold uppercase tracking-[0.1em] ${
              STATUS_TONE[status?.tone] ?? STATUS_TONE.past
            }`}
          >
            {status?.label}
          </span>
          <h3 className="break-words text-base font-bold">{name}</h3>
          <p className="text-[0.73rem] uppercase tracking-[0.06em] text-muted">{role}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-[0_clamp(1.1rem,2vw,1.6rem)_1.4rem]">
        <p className="mb-[1.1rem] text-[0.92rem] leading-[1.75] text-muted">{desc}</p>
        <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[clamp(0.4rem,1vw,0.6rem)] max-[560px]:grid-cols-2 max-[560px]:gap-2 max-[560px]:[&>.result-box:nth-child(3):last-child]:col-span-2">
          {results.map((result) => (
            <ResultBox key={result.label} {...result} />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-[0.8rem] gap-y-[0.3rem] border-t border-line p-[1rem_clamp(1.1rem,2vw,1.6rem)]">
        <span className="flex items-center gap-1.5 text-[0.7rem] text-muted">
          <Calendar size={13} aria-hidden="true" />
          {period}
        </span>
        <span className="text-[0.7rem] text-muted">{platforms}</span>
      </div>
    </Reveal>
  );
}

export default ProjectCard;
