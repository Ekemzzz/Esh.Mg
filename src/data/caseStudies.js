import { galleries } from './galleries.js';
import { projects } from './projects.js';

/**
 * The written case studies — five engagements, each carrying the full record:
 * brand, industry, role, background, objectives, challenges, strategy, execution,
 * tools, results and the lesson.
 *
 * Nothing here is new information. Every figure is read back out of
 * `projects.js` (which carries what the pre-migration site stated) or counted out
 * of `galleries.js` (which the image pipeline generates from the files that
 * actually exist in this repository). A case study cannot drift from the portfolio
 * tile it came from, because it does not store its own copy of the numbers — and
 * `scripts/smoke.mjs` fails the build if the two ever disagree.
 *
 * The same rule governs the narrative. Objectives, challenges, strategy and
 * execution restate the documented scope of the engagement — the responsibilities,
 * deliverables, channels and the method already published in `services.js`. Where
 * a number was reported at the time rather than measured by me, the result carries
 * `attribution: 'reported'` and the section says what that means.
 */

/* ── Evidence pulled from the archive itself ───────────────────────────── */

const BY_SLUG = new Map(
  galleries.flatMap((gallery) => gallery.items).map((item) => [item.slug, item]),
);

/** Screenshots exported from the design tools stamp `YYYYMMDD-HHMMSS` into the name. */
const STAMP = /(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})/;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const monthLabel = (key) => {
  const [year, month] = key.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
};

/** Every LAOS file whose own filename carries the day it was made. */
const laosStamped = galleries
  .filter((gallery) => gallery.id !== 'other-designs')
  .flatMap((gallery) => gallery.items)
  .map((item) => {
    const m = STAMP.exec(item.slug);
    return m ? { key: `${m[1]}-${m[2]}`, day: `${m[3]}`, year: Number(m[1]) } : null;
  })
  .filter(Boolean)
  .sort((a, b) => a.key.localeCompare(b.key));

/** Monthly output, so the chart is a count of files and not a claim about reach. */
export const laosOutput = laosStamped.reduce((acc, item) => {
  const found = acc.find((month) => month.key === item.key);
  if (found) found.count += 1;
  else acc.push({ key: item.key, label: monthLabel(item.key), count: 1 });
  return acc;
}, []);

const laosPeak = laosOutput.reduce((best, month) => (month.count > best.count ? month : best), laosOutput[0]);

/** Calendar months from the first dated file to the last, inclusive. */
const calendarSpan = (first, last) => {
  const [fy, fm] = first.key.split('-').map(Number);
  const [ly, lm] = last.key.split('-').map(Number);
  return (ly - fy) * 12 + (lm - fm) + 1;
};

/** The dated span of the LAOS archive: first file, last file, peak month. */
export const laosSpan = {
  first: monthLabel(laosOutput[0].key),
  last: monthLabel(laosOutput.at(-1).key),
  /** Months that produced a dated file — fewer than the calendar span. */
  months: laosOutput.length,
  calendar: calendarSpan(laosOutput[0], laosOutput.at(-1)),
  stamped: laosStamped.length,
  peak: `${laosPeak.label} · ${laosPeak.count} files`,
  peakCount: laosPeak.count,
};

/**
 * Five moments that can be pointed at. Each one is a file in this repository, and
 * its date is read from that file's name rather than typed in here, so renaming or
 * removing it changes the timeline instead of leaving a wrong date behind.
 */
const milestone = (slug, note) => {
  const item = BY_SLUG.get(slug);
  const stamp = item ? STAMP.exec(item.slug) : null;
  return stamp
    ? {
        key: `${stamp[1]}-${stamp[2]}`,
        when: monthLabel(`${stamp[1]}-${stamp[2]}`),
        label: item.alt,
        note,
      }
    : null;
};

export const laosMilestones = [
  milestone('laos-20241222-000304-0000', 'The earliest dated file in the LAOS archive.'),
  milestone('my-choice-laos-20250103-020429-0000', 'The trivia format the community voted on.'),
  milestone('laos-billboard-square-20250305-081244-0000', 'Square cut, built to the billboard artwork.'),
  milestone('laos-20260103-084623-0000', 'The campaign visual that closes the archive.'),
  /* The animated loop stamps its name day-first, so its month is stated rather
     than parsed — 19 May 2025, the only moving file in the repository. */
  { when: 'May 2025', key: '2025-05', label: 'Animated LAOS community meme GIF', note: 'The one motion piece in the archive.' },
]
  .filter(Boolean)
  .sort((a, b) => a.key.localeCompare(b.key));

/* ── How the archive counts up ─────────────────────────────────────────── */

const archiveOf = (id) => galleries.find((gallery) => gallery.id === id);

/** Output I produced, countable from the files themselves. */
export const shipped = [
  { label: 'LAOS social designs', count: archiveOf('laos-designs')?.count ?? 0 },
  { label: 'LAOS memes', count: archiveOf('laos-memes')?.count ?? 0 },
  { label: 'Designs for other projects', count: archiveOf('other-designs')?.count ?? 0 },
];

export const shippedTotal = shipped.reduce((sum, item) => sum + item.count, 0);

/** Every LAOS file in the repository, dated or not — the denominator for the chart. */
export const laosTotal = shipped[0].count + shipped[1].count;

/* ── Section copy ──────────────────────────────────────────────────────── */

export const casesSection = {
  titleLead: 'Five written',
  titleAccent: 'case studies',
  titleTail: '.',
  sub: 'Plan, execution and measurement — set out the way I would hand it to a founder: what the room looked like, what I was asked to do, what I actually did, and what was reported afterwards.',
  /** The index rail above the cases. */
  rail: { label: 'The five, in order' },
  /** The three tiers the whole section is organised around. */
  legendLead: 'Every figure carries one of three tags, because they do not mean the same thing.',
  measurement: {
    heading: 'The same figures, set side by side',
    lead: 'Only three comparisons survive the audit: how large each space was, what came out of the design work, and which engagements reported a growth figure. Nothing else is lined up here, because nothing else was recorded the same way twice.',
    scaleNote:
      'The size of the community at the point the engagement reported it. This describes the room the work happened in, not my share of the growth.',
    outputNote:
      'Files in this repository, counted by the build rather than remembered. It is a floor: work that was posted and never exported is not in these numbers.',
  },
  methodology: {
    heading: 'How to read these numbers',
    body: 'Nothing on this page was modelled, projected or averaged to make a point look better. Community sizes are the size of the space I worked in — they describe the room, not my share of it. Reported figures are the ones the engagement’s own reporting carried at the time, restated here exactly as they were written; I cannot re-audit them now and I am not pretending to. Output counts are different in kind: they are files in this repository, counted by the build.',
    gapLead: 'What is deliberately missing:',
    gapBody:
      'No reach, impression or conversion trend is shown, because no time series was recorded for any of these engagements. Where a baseline was not kept, the honest chart is an empty one.',
  },
  labels: {
    background: 'The situation',
    objectives: 'Objectives',
    challenges: 'Challenges',
    strategy: 'Strategy',
    execution: 'Execution',
    tools: 'Tools used',
    results: 'Results',
    lesson: 'What it taught me',
    timeline: 'How the year actually ran',
    milestones: 'Dated artefacts',
    beforeAfter: 'Reported growth, indexed',
    openCase: 'Open the full case file',
    scale: 'Scale of the community',
    output: 'Output counted from the archive',
    total: 'files designed and kept',
    casesCount: 'engagements written up',
    growthCount: 'reported a growth figure',
  },
  /** The before/after framing, stated once rather than per chart. */
  indexNote: 'Indexed to 100 at the point I joined, so a reported 90% growth reads as 100 → 190. It shows the direction and size of the change the engagement reported, not an absolute member count.',
};

/** The three attribution tiers, defined where they are first used. */
export const attributions = [
  {
    id: 'community',
    name: 'Community-wide',
    line: 'The size or activity of the whole space. Context for the work, not a result I produced on my own.',
  },
  {
    id: 'reported',
    name: 'Reported at the time',
    line: 'A figure the engagement’s own reporting carried. Restated here as it was written; not independently auditable now.',
  },
  {
    id: 'direct',
    name: 'Directly mine',
    line: 'Output I produced and can count — files in this archive, roles earned, campaigns run end to end.',
  },
];

const ATTRIBUTION_IDS = new Set(attributions.map((item) => item.id));

/* ── The case studies ───────────────────────────────────────────────────
   `projectId` is the only link to the portfolio: role, period, platforms,
   industry line and every result are read from that record at render time. */

const caseStudies = [
  {
    projectId: 'laos-network',
    background:
      'LAOS is a real-world-asset network: tokenised physical collateral, a public roadmap, a token. None of that is obvious from a feed, and the community had to understand it before anyone could advocate for it. I worked inside the space as a moderator from 2024 into 2026, across Discord and Telegram, producing the visual and cultural layer around the product story and coordinating the Zealy campaign that brought new people through the door.',
    objectives: [
      'Make an infrastructure product legible to non-technical members without a deck',
      'Keep both channels answered every day, including the hard questions',
      'Give the Zealy campaign creative and a task flow people actually finished',
      'Lift daily activity with programming rather than announcements alone',
    ],
    challenges: [
      'Explainer-heavy subject matter competing with a scroll-speed feed',
      'Two channels with different norms — Discord structure, Telegram speed',
      'Campaign onboarding that only counts if the newcomer stays and speaks',
      'Humour that has to stay on-brand: the joke carries a real claim about the product',
    ],
    strategy: [
      'One asset, several formats — the same explainer rebuilt square, as a thread, as a meme',
      'Programme the week: trivia, games and polls scheduled instead of improvised',
      'Culture first, product inside it — memes built to forward, with the claim intact',
      'Campaign and community run as one loop, so Zealy tasks ended in the channels I was answering',
    ],
    execution: [
      'Designed the explainer and infographic set the community ran on: platform features, RWA tokenisation, “what makes LAOS different”, the 2024–25 roadmap',
      'Produced the meme library, including the one animated loop in the archive',
      'Coordinated the Zealy campaign end to end — creative, task flow, follow-through',
      'Ran daily Q&A in Discord and Telegram, and introduced the games and polls',
    ],
    tools: ['Discord', 'Telegram', 'Zealy'],
    /** Only this case has dated artefacts, so only this one gets a real timeline. */
    dated: true,
    lesson:
      'Programming beats posting. The games, the trivia and the polls did more for daily activity than any announcement, because they gave members something to answer rather than something to read. Memes carried reach; the explainer set carried the product truth underneath them — one without the other is noise.',
    evidence: 'Output counted from the 100 LAOS files in this repository; scale and rates as reported by the project during the engagement.',
  },
  {
    projectId: 'chaindustry',
    background:
      'Chaindustry was a fast-growing consumer tech community, and growth is the hard part of a community rather than the easy part: the questions multiply, the tone has to hold, and the same people stop replying for you. I ran the community and the social side across Telegram and Facebook — content, memes, an organised challenge programme and the moderation that scaling forces on you.',
    objectives: [
      'Hold a daily posting rhythm on two channels without dropping either',
      'Turn passive members into participants through a repeatable challenge format',
      'Keep answer quality steady while the member count climbed',
      'Give the team a read on activity rather than a vibe',
    ],
    challenges: [
      'A tech audience with short patience and long questions',
      'Two channels that need different copy, different pacing, different moderation',
      'Challenge fatigue — a mechanic that works once stops working on the second run',
      'No design archive to lean on: the output lived in the channels, not in files',
    ],
    strategy: [
      'One challenge format, run on a clock, so participation becomes habit',
      'Memes and posts written for the channel they land on, never cross-posted unchanged',
      'Discussion prompted with a question rather than an announcement',
      'Reporting kept against member activity so the programme could be adjusted',
    ],
    execution: [
      'Daily posting and replies across Telegram and Facebook',
      'Built and ran the recurring community challenge',
      'Wrote the meme and post library for a fast-moving tech audience',
      'Moderated and supported members as the group scaled',
      'Reported engagement against member activity',
    ],
    tools: ['Telegram', 'Facebook'],
    lesson:
      'A challenge is a retention tool, not a growth hack. The runs that worked were the ones people already knew the rules of — the format had to be boring enough to join cold and consistent enough to return to. Chasing new mechanics every month cost more participation than it bought.',
    evidence: 'Scale and rates as reported by the project during the engagement; no file archive exists for this work.',
  },
  {
    projectId: 'laskill',
    background:
      'LAskills is a skills and education community, where the value is the conversation between members rather than the announcements from the brand. I managed it across Facebook and Instagram on a weekly rhythm: structured discussions, a moderation workflow written down so it survived being handed over, and engagement campaigns planned a week ahead instead of improvised on the day.',
    objectives: [
      'Give members a reason to post, not only to read',
      'Put the moderation workflow on paper so responses stopped depending on memory',
      'Run a weekly campaign cadence across two visual channels',
      'Keep discussion useful as the member base grew',
    ],
    challenges: [
      'An education audience arrives with a question and leaves without one answered',
      'Facebook and Instagram reward different behaviour from the same group',
      'Structured discussion needs prompting; left alone it flattens into greetings',
      'Volume of repeats — the same questions, which is a content signal, not a nuisance',
    ],
    strategy: [
      'Prompt the discussion with a format that repeats weekly, so members know the drill',
      'Write the moderation workflow down and answer the repeated questions in public',
      'Plan the campaign calendar a week ahead, with the discussion topic inside it',
      'Treat unanswered questions as the next week’s content list',
    ],
    execution: [
      'Ran the weekly engagement campaign calendar',
      'Wrote and applied the moderation workflow and response guide',
      'Built discussion formats for Facebook and Instagram',
      'Stewarded the threads rather than policing them',
    ],
    tools: ['Facebook', 'Instagram'],
    lesson:
      'Documentation is community work. The moderation guide mattered more than any single post, because it is what made the space consistent when I was not in it — and consistency is what an education community is actually selling.',
    evidence: 'Scale and rates as reported during the engagement; the work ran inside the channels and left no file archive.',
  },
  {
    projectId: 'stafi',
    background:
      'StaFi Protocol is liquid staking — a product whose value depends on people trusting something they cannot easily verify. I ran day-to-day community activity across Discord and Telegram: facilitating the technical discussions rather than flattening them, turning project updates into posts members actually followed, and keeping the space welcoming while participation rose.',
    objectives: [
      'Make protocol updates land without reducing them to hype',
      'Keep technical discussion open to people who are not engineers',
      'Sustain participation between releases, when there is nothing to announce',
      'Hold the tone of the space as activity increased',
    ],
    challenges: [
      'A DeFi audience that reads the contract, not the marketing',
      'Update cadence that is spiky — long quiet stretches, then a release',
      'Questions that need a real answer or none at all',
      'Retention between announcements, which is where most communities lose people',
    ],
    strategy: [
      'Rewrite every update for the channel it was posted in, keeping the technical claim intact',
      'Run AMA follow-ups and discussion prompts in the quiet stretches',
      'Answer precisely; escalate what I could not verify instead of guessing',
      'Protect the room — moderation that keeps it welcoming as activity rises',
    ],
    execution: [
      'Published the project-update posts',
      'Facilitated technical discussion and AMA follow-ups',
      'Handled member questions across Discord and Telegram',
      'Kept participation prompts running between releases',
    ],
    tools: ['Discord', 'Telegram'],
    lesson:
      'In a technical community, restraint is the content. The updates that performed were the ones that admitted what the product did not do yet — the hype versions got replies, the honest ones got trust, and only one of those compounds.',
    evidence: 'Scale and rates as reported during the engagement; no artefact archive was exported from this work.',
  },
  {
    projectId: 'dexari',
    background:
      'Dexari is the one case here where I was not the community manager. I joined as an OG member of the trading community and became an early tester of the app — using the product, filing what was broken, and taking part in the community competition. It is in this section precisely because the attribution is different: the campaign numbers below are the community’s, and my contribution was the feedback loop and the presence.',
    objectives: [
      'Test the trading app as an ordinary user would, on real flows',
      'Report defects, gaps and UX friction in writing, with enough detail to act on',
      'Keep discussion active between releases',
      'Compete in the community campaign rather than watch it',
    ],
    challenges: [
      'Feedback that is useful to a product team, not a list of complaints',
      'Reproducing trading-edge cases outside a live market',
      'Staying a participant while behaving like a tester',
      'Nothing here is mine to claim — the campaign result belongs to the whole community',
    ],
    strategy: [
      'Write every report as steps, expected result, actual result',
      'Prioritise what blocks a new user over what annoys a power user',
      'Show up daily in the channels, so the feedback had context people already trusted',
      'Enter the competition as a distribution channel for the product, not a prize hunt',
    ],
    execution: [
      'Ran product and UX feedback passes on the trading app',
      'Filed defects, areas for improvement and UX friction',
      'Entered the community competition',
      'Contributed to daily discussion alongside the moderation team',
    ],
    tools: ['Discord', 'Telegram'],
    lesson:
      'Being the person who tests in public is a job. The reports that got fixed were the ones written as reproducible steps, and the reason anyone read them at all was that I had already spent months answering questions in the same channels.',
    evidence:
      'The 600K trades and 20K onboards are the campaign’s community-wide figures, not my share of them. The OG role and the feedback passes are mine.',
  },
];

/* ── Assembly ──────────────────────────────────────────────────────────── */

const projectOf = (id) => projects.find((project) => project.id === id);

/** The result figures, read from the portfolio record and tagged by kind. Exported because the
 *  suite checks every recorded label against it: an unlisted one defaults, and a default applied
 *  to a community-wide count is a claim the page did not mean to make. */
export const TAG_BY_LABEL = {
  Members: 'community',
  Followers: 'community',
  // A record may name its size more precisely than the bare metric; the tag has to follow, or the
  // figure silently reads as something I reported rather than something the community counts.
  'Community Followers': 'community',
  'Community Growth': 'reported',
  // Dexari captions its milestones by what they are. The bare keys stay, because Syntetika and
  // Dinari still use them, and an unlisted label would default to `reported` — which is the one
  // tag these two figures must not carry.
  'Platform Trades': 'community',
  'Competition-Associated Onboards': 'community',
  'Community Role Earned': 'direct',
  // Dinari captions its trio as the community's activity over the period rather than a tally.
  'Community Members': 'community',
  'Members Onboarded': 'community',
  'Reported Engagement Rate': 'reported',
  Growth: 'reported',
  'Engagement Rate': 'reported',
  Trades: 'community',
  Onboards: 'community',
  'Role Earned': 'direct',
  'Launch Member': 'direct',
  Contributor: 'direct',
};

/** Reported growth percentages, so the before/after chart needs no new data. Matched on the word
    rather than the exact label, because a record may caption it as `Community Growth`. */
const growthOf = (results) => {
  const growth = results.find((result) => /Growth/.test(result.label));
  const pct = growth ? Number.parseInt(growth.num, 10) : NaN;
  return Number.isFinite(pct) ? { from: 100, to: 100 + pct, as: growth.num } : null;
};

export const cases = caseStudies.map((study, index) => {
  const project = projectOf(study.projectId);
  if (!project) throw new Error(`caseStudies.js references an unknown project: ${study.projectId}`);
  const results = project.results.map((result) => ({
    ...result,
    attribution: TAG_BY_LABEL[result.label] ?? 'reported',
  }));
  const size = results.find((result) => /Members|Followers/.test(result.label)) ?? null;
  return {
    ...study,
    index,
    id: project.id,
    name: project.name,
    industry: project.short,
    role: project.role,
    period: project.period,
    platforms: project.platforms,
    categories: project.categories,
    archives: project.archives ?? [],
    results,
    growth: growthOf(results),
    size,
    hasFiles: project.media.length > 0,
  };
});

/** The five communities, largest first — the only comparative chart the data supports. */
export const scaleChart = cases
  .filter((item) => item.size)
  .map((item) => ({
    id: item.id,
    name: item.name,
    label: item.size.label,
    num: item.size.num,
    value: Number(item.size.num.replace(/[^0-9.]/g, '')) * (/K|k/.test(item.size.num) ? 1000 : 1),
  }))
  .sort((a, b) => b.value - a.value);

export const scaleMax = scaleChart.length ? scaleChart[0].value : 1;

/** Cases that report a growth figure — the before/after set, and nothing else. */
export const growthChart = cases
  .filter((item) => item.growth)
  .map((item) => ({ id: item.id, name: item.name, ...item.growth }));

/** Guard: an untagged result would silently read as a claim I made. */
export const untaggedResults = cases.flatMap((item) =>
  item.results.filter((result) => !ATTRIBUTION_IDS.has(result.attribution)),
);

export const caseIds = cases.map((item) => item.id);
