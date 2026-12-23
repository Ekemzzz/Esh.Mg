import { projects } from './projects.js';
import { attributionFor, caseIds } from './caseStudies.js';

/**
 * The experience timeline.
 *
 * No row here is written from scratch: each one is a record in `projects.js`, so a
 * responsibility or a figure cannot drift away from the portfolio tile and the case
 * file that describe the same engagement. What this file adds is the one thing the
 * portfolio does not carry — what *kind* of engagement each one was, and where its
 * year range sits against the four years.
 *
 * Role titles, durations and channel pairings agree with the CV
 * (`public/cv/eshiet-ekemini-cv.pdf`), which lists four management engagements plus
 * one combined line for the early community roles.
 */

/** The window the bars are measured against, in half-year slots. 2026 is still running. */
export const RANGE = { from: 2024, to: 2026 };

/** Slot index for a year: 2024 → 1, 2025 → 3, 2026 → 5 (CSS grid is 1-based). */
const slotOf = (year) => (year - RANGE.from) * 2 + 1;

/** The slots the track is divided into; a bar is `start / span` against these. */
export const rulerSlots = (RANGE.to - RANGE.from + 1) * 2;

/**
 * Shared by every row bar, so all of them are placed by the same measurement. It is
 * an inline style rather than a class because the count comes from the data.
 */
export const trackStyle = { gridTemplateColumns: `repeat(${rulerSlots}, minmax(0, 1fr))` };

/**
 * Reads the year range out of a period string — `2024 – 2026`, `2025-2026` — so the
 * bar is derived from the stated dates instead of being positioned by hand.
 */
export const spanOf = (period) => {
  const years = ((period || '').match(/\d{4}/g) || []).map(Number);
  if (!years.length) return null;
  const from = Math.min(...years);
  const to = Math.max(...years);
  return { from, to, start: slotOf(from), span: (to - from) * 2 + 2 };
};

/**
 * The five kinds of engagement a portfolio can contain. `mark` is the same
 * filled / outlined / dashed language the case files use for attribution, so one
 * visual vocabulary carries both ideas. Only `name` and `mark` print now — in the
 * gutter of each dated row — since the section no longer carries a legend; the two
 * `absent` kinds appear nowhere on the page and exist as the record's own statement
 * that it claims neither employment nor volunteering.
 */
export const engagementTypes = [
  {
    id: 'contract',
    name: 'Contract engagement',
    mark: 'filled',
    line: 'Taken on for a period to run the community, the channels or both. Every dated management role here is one.',
  },
  {
    id: 'independent',
    name: 'Independent project work',
    mark: 'outlined',
    line: 'Creative produced against a single brief, with no ongoing role attached to it.',
  },
  {
    id: 'membership',
    name: 'Community membership',
    mark: 'dashed',
    line: 'Joined as a member. The role shown was earned inside the community rather than assigned to me.',
  },
  {
    id: 'employment',
    name: 'Formal employment',
    mark: 'absent',
    line: 'A salaried position. Nothing on this page is documented as one, so this mark appears nowhere on the ruler.',
  },
  {
    id: 'volunteer',
    name: 'Volunteer contribution',
    mark: 'absent',
    line: 'Unpaid work for a project. Nothing here is recorded as volunteering either — the OG roles were memberships, not posts.',
  },
];

/** What each engagement in the record actually was. */
const KIND = {
  'laos-network': 'contract',
  chaindustry: 'contract',
  laskill: 'contract',
  stafi: 'contract',
  dexari: 'membership',
  syntetika: 'membership',
  dinari: 'membership',
  cere: 'independent',
  digishares: 'independent',
  colossus: 'independent',
  junction: 'independent',
};

/** Editorial order: current work first, then what closed, each in record order. */
const DATED = ['laos-network', 'chaindustry', 'laskill', 'stafi', 'dexari', 'syntetika', 'dinari'];
const UNDATED = ['cere', 'digishares', 'colossus', 'junction'];

/**
 * How the CV itself lists each engagement, transcribed from
 * `public/cv/eshiet-ekemini-cv.pdf` rather than remembered. It is printed against
 * every row so the two cannot disagree quietly: the CV merges Dinari and Dexari into
 * one line, dates that line 2025, and does not mention Syntetika at all.
 */
const CV_LINE = {
  'laos-network': 'Community Moderator · 2024 – 2026',
  chaindustry: 'Community & Social Manager · 2024 – 2026',
  laskill: '“LAskills (Facebook, Instagram)” · Community Manager · 2025 – 2026',
  stafi: 'Community Manager · 2024 – 2025',
  dexari: '“Dinari and Dexari (Discord, Telegram)” · Early Community Roles · 2025',
  dinari: '“Dinari and Dexari (Discord, Telegram)” · Early Community Roles · 2025',
  syntetika: null,
};

const projectOf = (id) => projects.find((project) => project.id === id);

/** One dated row, assembled out of the portfolio record. */
const datedRow = (id) => {
  const project = projectOf(id);
  if (!project) throw new Error(`experience.js references an unknown project: ${id}`);
  const span = spanOf(project.period);
  if (!span) throw new Error(`experience.js expects ${id} to carry a dated period`);
  const sameYear = span.from === span.to;
  return {
    id,
    name: project.name,
    role: project.role,
    period: project.period,
    periodLabel: sameYear ? String(span.from) : `${span.from} – ${span.to}`,
    durationLabel: sameYear ? 'Within one calendar year' : `${span.to - span.from + 1} calendar years`,
    platforms: project.platforms,
    summary: project.summary,
    responsibilities: project.responsibilities,
    type: KIND[id],
    span,
    cvLine: CV_LINE[id] ?? null,
    caseFile: caseIds.includes(id),
    achievements: project.results.map((result) => ({
      ...result,
      attribution: attributionFor(result.label),
    })),
  };
};

/** One undated commission: what was made, not how long it ran. */
const commissionRow = (id) => {
  const project = projectOf(id);
  if (!project) throw new Error(`experience.js references an unknown project: ${id}`);
  return {
    id,
    name: project.name,
    role: project.role,
    platforms: project.platforms,
    short: project.short,
    type: KIND[id],
    deliverables: project.deliverables,
    archive: (project.archives || [])[0] ?? null,
  };
};

export const dated = DATED.map(datedRow).sort(
  (a, b) => b.span.to - a.span.to || a.span.from - b.span.from,
);

export const commissions = UNDATED.map(commissionRow);

/** Every engagement the page claims, dated or not. */
export const engagements = [...dated, ...commissions];

/** How many engagements a given kind accounts for, so the record can be totalled. */
export const countOfType = (id) => engagements.filter((item) => item.type === id).length;

/** What the section labels the rows with. The heading and the explanatory copy are
 *  gone: the section opens on the engagements themselves. */
export const experienceSection = {
  labels: {
    responsibilities: 'Responsibilities',
    achievements: 'Achievements',
    caseFile: 'Read the case study',
    projectFile: 'Open the project file',
    commissions: 'Independent design commissions',
    commissionsLead:
      'Single briefs rather than roles: one or two plates each, delivered into the project’s own channels. The CV does not date them and neither does this page — the archive is the evidence.',
    commissionsUndated: 'No date on record',
    archive: 'Open the design archive',
    cvLabel: 'On the CV',
    cvAbsent: 'In the portfolio record, not on the CV',
    datedLead: 'Engagements with a period against them',
    footNote:
      'On the CV, Dinari and Dexari are one line — “Early Community Roles”, 2025. Syntetika is not on the CV at all; it is in the portfolio record, so it is here.',
  },
};
