import { projects } from './projects.js';
import { caseIds } from './caseStudies.js';

/**
 * The experience timeline.
 *
 * These five engagements are stated here in their own words — title, organisation,
 * years, channels, what the work was — rather than assembled out of `projects.js`.
 * Each row still links to the record it belongs to through `projects`, so the project
 * file and the case study stay reachable, and so the suite can check that no row is
 * placed against a client the portfolio does not hold.
 *
 * The wording is deliberately wider than the record's: the portfolio tiles describe what
 * was done day to day (`Community Moderator`), these rows describe the remit
 * (`Community, Social Media & Brand Manager`). Where the two differ, the tile carries the
 * wording the downloadable CV matches, so the two are not interchangeable.
 */

/** The years the record covers. 2026 is still running. */
const RANGE = { from: 2024, to: 2026 };

/**
 * Reads the year range out of a period string — `2024 – 2026`, `2025` — so the labels a
 * row prints are measured from the dates it states instead of being written by hand.
 */
export const spanOf = (period) => {
  const years = ((period || '').match(/\d{4}/g) || []).map(Number);
  if (!years.length) return null;
  return { from: Math.min(...years), to: Math.max(...years) };
};

/**
 * Five engagements, in the order they are read.
 */
const STATED = [
  {
    id: 'laskill',
    title: 'Social Media & Digital Growth Manager',
    org: 'LAskills',
    period: '2025 – 2026',
    platforms: 'Facebook · Instagram',
    projects: ['laskill'],
    bullets: [
      'Managed and engaged the online learning community through structured discussions, moderation workflows, and recurring engagement activities.',
      'Monitored community interactions, reviewed member contributions, and responded to enquiries while maintaining a positive, organised, and supportive online environment.',
      'Developed platform-specific social media strategies and monthly content calendars aligned with organisational goals and audience needs.',
      'Created and edited engaging video content to support learning, increase audience engagement, and strengthen the organisation’s online presence.',
      'Built strategic partnerships and supported student recruitment initiatives, onboarding tech enthusiasts and creatives into LAskills training programmes.',
    ],
  },
  {
    id: 'chaindustry',
    title: 'Community, Social Media & Brand Manager',
    org: 'Chaindustry',
    period: '2024 – 2026',
    platforms: 'Telegram · Facebook · WhatsApp',
    projects: ['chaindustry'],
    bullets: [
      'Managed the brand’s online presence across social media platforms, overseeing content planning, review and publishing to maintain consistent and engaging communication.',
      'Developed compelling brand narratives, positioning statements and marketing campaigns to strengthen brand identity and audience engagement.',
      'Created engaging video content and promotional materials to support new training sessions, programmes and marketing campaigns.',
      'Moderated and managed Telegram, Facebook and WhatsApp communities, overseeing member onboarding, responding to enquiries and maintaining a safe, welcoming and active environment.',
    ],
  },
  {
    id: 'laos-network',
    title: 'Community, Social Media & Brand Manager',
    org: 'LAOS Network',
    period: '2024 – 2026',
    platforms: 'Discord · Telegram',
    projects: ['laos-network'],
    bullets: [
      'Created and shared engaging community content, encouraged member participation, and maintained an active and welcoming community environment.',
      'Coordinated a Zealy campaign and leveraged polls, games, and interactive content to increase community engagement and participation.',
      'Developed brand voice and messaging guidelines to ensure consistent communication of the project’s identity across community channels.',
      'Produced engaging visual and multimedia content, including graphics, memes, GIFs, and videos, aligned with the project’s goals and vision.',
      'Managed project communications across social channels, shared updates, responded to community enquiries, and ensured information was communicated clearly and consistently.',
    ],
  },
  {
    id: 'stafi',
    title: 'Community & Communications Manager',
    org: 'StaFi Protocol',
    period: '2025',
    platforms: 'Discord · Telegram',
    projects: ['stafi'],
    bullets: [
      'Facilitated community discussions, shared project updates, encouraged member participation and supported the growth of an active online community.',
      'Monitored Discord and Telegram channels, addressed member concerns, enforced community guidelines and maintained a respectful and engaging environment.',
      'Supported clear and consistent communication between the project and its community, helping to build positive relationships and keep members informed.',
      'Created engaging community-focused content, including memes, GIFs and educational explainers, to communicate project updates, simplify concepts and drive engagement.',
    ],
  },
  {
    /* One row for two communities, the way the CV lists them. Both project files are
       linked, so neither engagement loses its route into the record. */
    id: 'dinari-dexari',
    title: 'Early Brand, Campaign & Community Experience',
    org: 'Dinari & Dexari',
    period: '2024 – 2025',
    platforms: 'Discord · Telegram · Social Media Campaigns · Digital Product Testing',
    projects: ['dinari', 'dexari'],
    bullets: [
      'Supported social media campaigns and brand awareness by welcoming community members, sharing project updates, communicating product information and encouraging audience engagement.',
      'Contributed to brand development and community visibility through consistent communication, product awareness initiatives and participation in community activities.',
      'Tested the Dexari trading app during its early development stage, provided product feedback, reported issues and participated in community competitions.',
    ],
  },
];

const projectOf = (id) => {
  const project = projects.find((entry) => entry.id === id);
  if (!project) throw new Error(`experience.js references an unknown project: ${id}`);
  return project;
};

/** One dated row, with the label the gutter prints, measured from its stated years. */
const datedRow = (row) => {
  const span = spanOf(row.period);
  if (!span) throw new Error(`experience.js expects ${row.id} to carry a dated period`);
  const sameYear = span.from === span.to;
  if (span.to > RANGE.to || span.from < RANGE.from) {
    throw new Error(`experience.js places ${row.id} outside the ${RANGE.from}–${RANGE.to} window`);
  }
  return {
    ...row,
    span,
    periodLabel: sameYear ? String(span.from) : `${span.from} – ${span.to}`,
    files: row.projects.map((id) => ({
      id,
      name: projectOf(id).name,
      caseFile: caseIds.includes(id),
    })),
  };
};

/** One undated commission: what was made, not how long it ran. */
const commissionRow = (id) => {
  const project = projectOf(id);
  return {
    id,
    name: project.name,
    role: project.role,
    platforms: project.platforms,
    short: project.short,
    deliverables: project.deliverables,
    archive: (project.archives || [])[0] ?? null,
  };
};

/** The four design commissions, still read out of the record: they are what the tiles hold. */
const UNDATED = ['cere', 'digishares', 'colossus', 'junction'];

export const dated = STATED.map(datedRow);

export const commissions = UNDATED.map(commissionRow);

/** What the section labels itself and its rows with. The scale, the legend and the
 *  explanatory copy are gone: the section opens on its heading and the engagements. */
export const experienceSection = {
  /** Split the way every other section splits its headline: the accented word is the one
   *  the display italic takes, and it is the word the nav already shortens the section to. */
  titleLead: 'Work',
  titleAccent: 'Experience',
  titleTail: '',
  labels: {
    caseFile: 'Read the case study',
    projectFile: 'Open the project file',
    commissions: 'Independent design commissions',
    commissionsLead:
      'Single briefs rather than roles: one or two plates each, delivered into the project’s own channels. The CV does not date them and neither does this page — the archive is the evidence.',
    commissionsUndated: 'No date on record',
    archive: 'Open the design archive',
    footNote:
      'Dinari and Dexari are one line on the CV — “Early Community Roles”, 2025 — and one row here. Syntetika is in the portfolio record and not on the CV, so it sits under Work rather than among these.',
  },
};
