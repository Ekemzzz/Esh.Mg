import { galleries, contentCards } from './galleries.js';

/**
 * The portfolio index — nine categories and eleven projects.
 *
 * The records are the source of truth for the project spreads, which the Experience rows
 * open. The filterable index that used to list them (`Work`) is no longer mounted by
 * `App.jsx`: the categories survive as the chips inside a spread, and the suite still
 * renders the section on its own so the mapping cannot rot while it is off the page.
 *
 * Two rules govern everything in this file, and `scripts/smoke.mjs` enforces both:
 *
 * 1. **No invented clients, projects or numbers.** Every `results` figure is one that
 *    already existed on the pre-migration site; every project is either a community
 *    role that was documented there or a body of design files that exists in the
 *    repository. Where a project has no measurement, `results` is absent and the
 *    detail view prints nothing rather than a guess; `quoteInFile: false` files a client's
 *    words in the testimonial band alone. `resultsInFile: false` hands the figures to
 *    `caseStudies.js` instead of the spread — and the case-study section is no longer
 *    mounted on the page, so those six trios are checked by the suite rather than read
 *    by a visitor. The pin stays: hiding a figure is a stated decision, never a side
 *    effect.
 * 2. **Every image resolves through the generated manifest.** `media` carries slugs
 *    from `src/data/galleries.js`, never copied paths, so a renamed or removed
 *    asset fails the suite instead of rendering a hole.
 *
 * Two of the nine categories (UGC, AI content) have no documented case study yet.
 * They stayed in the filter bar — the brief asks for nine — and the unmounted section
 * rendered an honest "nothing filed yet" panel for them rather than a fabricated project.
 * With the index off the page, that statement prints nowhere: the two disciplines remain
 * offered in Services and their explanation lives in `portfolioSection` below.
 */

/* ── Manifest lookups ───────────────────────────────────────────────────── */

/** Slug → manifest item. The six content cards win, because they carry captions. */
const BY_SLUG = new Map();
for (const item of [...galleries.flatMap((g) => g.items), ...contentCards]) {
  BY_SLUG.set(item.slug, item);
}

/**
 * One piece of real output from the archive.
 * `kind: 'motion'` marks the only moving asset in the repository — the animated LAOS
 * meme — so a spread can say so and the viewer can let it loop.
 */
const shot = (slug, kind = 'image') => {
  const item = BY_SLUG.get(slug);
  return item ? { ...item, kind } : null;
};

/** Live counts, so a deliverable never states a number the archive disagrees with. */
const galleryCount = (id) => galleries.find((g) => g.id === id)?.count ?? 0;
const DESIGNS = galleryCount('laos-designs');
const MEMES = galleryCount('laos-memes');
const OTHERS = galleryCount('other-designs');

/* ── Section copy ───────────────────────────────────────────────────────────
   Read by `Work.jsx`, which `App.jsx` no longer mounts. Kept because the suite still
   renders that section, and because this is the index's own wording: deleting it would
   turn a remount into a rewrite. The two lines that pointed at the grid — `capabilityLead`
   and `archiveLead` — are therefore data with no page consumer. */

export const portfolioSection = {
  titleLead: 'The work,',
  titleAccent: 'sorted by what it was for',
  titleTail: '.',
  sub: 'Eleven projects, nine disciplines. Each one states the role, what I was responsible for, what actually shipped and — where it was measured — what it did.',
  allLabel: 'All work',
  allHint: 'View every project',
  openLabel: 'Open project',
  countLabel: 'projects shown',
  /** Shown when a filter has no documented case study. */
  uncataloguedTitle: 'Nothing filed here yet',
  uncataloguedBody:
    'The capability is real and it is priced, but there is no write-up I would put my name on yet. Ask for samples and I will send them — I would rather show ten pieces than invent a case study.',
  uncataloguedLink: 'Ask for samples',
  /** Names the disciplines the Services index offers but the portfolio cannot document. */
  capabilityLead: 'Offered without a case study:',
  capabilityTail:
    'are services I sell and have delivered, but nothing there has been written up yet.',
  /** The line that ties the case studies to the archive below them. */
  archiveLead: 'Everything above is drawn from',
  archiveTail: '— the full design, meme and campaign archive, still one click away.',
  archiveCount: `${DESIGNS + MEMES + OTHERS} files in the archive`,
};

/** Row labels inside the detail view. */
export const portfolioLabels = {
  role: 'Role',
  period: 'Period',
  platforms: 'Platforms',
  responsibilities: 'What I was responsible for',
  deliverables: 'What shipped',
  results: 'What it did',
  /** Optional: only the engagements whose impact was described rather than counted carry it. */
  impact: 'Impact & contributions',
  media: 'From the project',
  motion: 'Motion',
  uncatalogued: 'No case study filed',
  close: 'Close project',
  archive: 'Open the full archive',
};

/* ── The nine categories ────────────────────────────────────────────────── */

export const categories = [
  {
    id: 'social',
    name: 'Social Media Management',
    line: 'Calendars, copy, design and publishing — plus the replies afterwards.',
  },
  {
    id: 'campaigns',
    name: 'Social Media Campaigns',
    line: 'Brief, mechanic, rollout, measurement, post-mortem.',
  },
  {
    id: 'content',
    name: 'Content Creation',
    line: 'Explainers, infographics, threads, memes — written per platform.',
  },
  {
    id: 'ugc',
    name: 'UGC Content',
    line: 'First-person, platform-native video that reads like a recommendation.',
  },
  {
    id: 'video',
    name: 'Video Editing',
    line: 'Cuts, loops and captions built for a sound-off feed.',
  },
  {
    id: 'ai',
    name: 'AI Content Creation',
    line: 'AI for volume, a human deciding what is allowed to ship.',
  },
  {
    id: 'community',
    name: 'Community Management',
    line: 'Architecture, onboarding, moderation and daily programming.',
  },
  {
    id: 'brand',
    name: 'Brand Management',
    line: 'Voice, positioning and visuals kept consistent while a project scales.',
  },
  {
    id: 'growth',
    name: 'Growth Strategy',
    line: 'Referral, ambassador and partnership loops that compound.',
  },
];

/* ── The projects ─────────────────────────────────────────────────────────
   Ordered by editorial weight, not by date: the grid gives the first tile in
   any result the largest frame, so the lead is always the strongest piece. */

export const projects = [
  {
    id: 'laos-network',
    name: 'LAOS Network',
    short: 'Web3 · RWA infrastructure',
    logo: '/brand/laos-logo.jpeg',
    logoAlt: 'LAOS logo',
    logoFit: 'contain',
    logoWidth: 554,
    logoHeight: 554,
    role: 'Community, Social Media & Brand Manager',
    period: '2024 – 2026',
    platforms: 'Discord • Telegram',
    categories: ['community', 'social', 'content', 'campaigns', 'brand', 'video'],
    /** The remit in one line, set under the name in the spread. Only records that state it
     *  print it; `short` stays the tile's own kicker. */
    scope: 'Community Management, Social Media, Content Creation & Campaign Execution',
    summary:
      'I contributed to the growth and day-to-day management of the LAOS Network community across Discord and Telegram. My work combined community engagement, social media management, content production, brand communication and Zealy campaign coordination.',
    desc: 'Contributed actively in the community by creating valuable memes and content aligned with the project’s vision, goals, and insights. I also coordinated the Zealy campaigns and answered to users needs. My presence in the community helped boost engagement by introducing games and polls, making the community more active, interactive, and lively.',
    responsibilities: [
      'Community Management: Managed daily community interactions, answered member questions, supported onboarding, and maintained an active and welcoming environment across Discord and Telegram.',
      'Social Media & Brand Communication: Shared project updates, managed communications, and maintained consistent messaging aligned with the project’s identity and vision.',
      'Campaign Management: Coordinated the Zealy campaign, supported campaign activities, and used interactive initiatives to encourage member participation.',
      'Content Creation: Produced graphics, memes, GIFs, videos, infographics and educational content tailored to the project’s goals.',
      'Engagement & Community Activities: Introduced polls, games and interactive content to encourage conversations and improve community participation.',
    ],
    deliverables: [
      // Counted out of the manifest rather than typed, so a renamed file changes the line instead
      // of leaving it a claim nobody can check.
      `${DESIGNS} social media designs — including explainers, infographics, roadmap visuals and campaign creatives.`,
      `${MEMES} memes — including an animated meme loop.`,
      'Community onboarding explainer — content designed to help new members understand the project.',
      'Educational content series — covering RWA tokenisation and what makes LAOS different.',
      'Zealy campaign creatives and task flow — supporting campaign communication and participation.',
      'Daily community support — responding to questions and maintaining engagement across Discord and Telegram.',
    ],
    results: [
      { num: '30K', label: 'Members' },
      { num: '90%', label: 'Growth' },
      { num: '90%', label: 'Engagement Rate' },
    ],
    /** Filed in `caseStudies.js`, which is where the two comparisons read them; the section is
     *  off the page now, so the spread is the only copy a visitor reads, and it states the work
     *  instead of counting it. */
    resultsInFile: false,
    archives: ['laos-designs', 'laos-memes'],
    media: [
      shot('laos-design-jpg'),
      shot('laos-roadmap'),
      shot('gifmeme-19052025092504', 'motion'),
      shot('laos-20260103-084623-0000'),
      shot('my-choice-laos-20250103-020429-0000'),
      shot('laos-design-4'),
      shot('laos-design-png'),
      shot('laos-billboard-square-20250305-081244-0000'),
    ],
  },
  {
    id: 'chaindustry',
    name: 'Chaindustry',
    short: 'Consumer tech community',
    logo: '/brand/chaindustry.ico',
    logoAlt: 'Chaindustry logo',
    logoFit: 'cover',
    logoWidth: 1000,
    logoHeight: 1000,
    role: 'Community, Social Media & Brand Manager',
    period: '2024 – 2026',
    platforms: 'Telegram • Facebook • WhatsApp',
    categories: ['community', 'social', 'brand', 'content', 'campaigns'],
    summary:
      'Managing the brand’s online presence, creating engaging content and building active communities across social media platforms. My work focused on strengthening brand identity, supporting marketing campaigns and maintaining consistent communication with the audience.',
    desc: 'Managed a fast growing tech community, by creating engaging contents, posts, memes and organised community challenge that drove user engagement.',
    responsibilities: [
      'Managed the brand’s online presence across Telegram, Facebook and WhatsApp, overseeing content planning, review and publishing.',
      'Developed brand narratives, positioning statements and marketing campaigns to strengthen brand identity and audience engagement.',
      'Created video content, promotional materials and other digital content to support training sessions, programmes and marketing activities.',
      'Managed community interactions, including member onboarding, moderation, responding to enquiries and maintaining a welcoming environment.',
      'Supported consistent brand communication and audience engagement across the different platforms.',
    ],
    deliverables: [
      'Social media content and promotional materials for brand campaigns and training programmes.',
      'Brand messaging and communication materials aligned with the organisation’s identity.',
      'Community management and moderation across three platforms.',
      'Content planning and publishing activities to maintain an active online presence.',
    ],
    results: [
      { num: '17K', label: 'Members' },
      { num: '90%', label: 'Growth' },
      { num: '92%', label: 'Engagement Rate' },
    ],
    /** Filed in `caseStudies.js`, where the two comparison charts read them. */
    resultsInFile: false,
    /** Stated rather than counted, and kept in the first person the brief arrived in. */
    impact: [
      'My contributions supported Chaindustry’s brand communication, content distribution and community engagement.',
      'I also helped maintain an organised and welcoming environment for members while supporting the promotion of its programmes and activities.',
    ],
    media: [],
  },
  {
    id: 'cere',
    name: 'Cere Network',
    short: 'Design · ecosystem narrative',
    logo: null,
    role: 'Visual & Content Design',
    period: null,
    platforms: 'X (Twitter) • LinkedIn',
    categories: ['content', 'social', 'brand'],
    summary:
      'Square-format ecosystem explainers — the vision of a data network, set out so it survives being scrolled past.',
    desc: 'Designed ecosystem-vision explainers and campaign visuals for Cere Network, as part of the design output produced for LAOS Network and other projects.',
    responsibilities: [
      'Explainer visuals carrying the ecosystem vision',
      'Square social-format design, typified to one system',
    ],
    deliverables: ['2 ecosystem-vision explainer designs'],
    results: [],
    archives: ['other-designs'],
    media: [shot('cere-designs'), shot('cere-designs-2')],
  },
  {
    id: 'laskill',
    name: 'LAskills',
    short: 'Skills & education community',
    logo: '/brand/laskill.png',
    logoAlt: 'LAskills logo',
    logoFit: 'contain',
    logoWidth: 402,
    logoHeight: 125,
    role: 'Social Media & Digital Growth Manager',
    period: '2025 – 2026',
    platforms: 'Facebook • Instagram',
    categories: ['social', 'community', 'content', 'campaigns'],
    summary:
      'Managed the organisation’s Facebook and Instagram presence, combining community engagement, content creation, social media campaigns and strategic partnerships to support its online visibility and student recruitment initiatives.',
    desc: 'Managed and engaged the LAskills online community with structured discussions, moderation workflows, and weekly engagement campaigns.',
    responsibilities: [
      'Social Media Strategy: Developed platform-specific strategies and monthly content calendars aligned with organisational goals and audience needs.',
      'Community Engagement: Managed online discussions, responded to enquiries and maintained an active, supportive learning community.',
      'Content Creation: Created and edited engaging video content to promote learning, increase audience engagement and strengthen the organisation’s online presence.',
      'Community Moderation: Established and applied moderation workflows to maintain organised and constructive interactions.',
      'Partnerships & Recruitment: Built strategic partnerships and supported student recruitment by connecting tech enthusiasts and creatives with LAskills training programmes.',
    ],
    deliverables: [
      'Monthly social media content calendars for Facebook and Instagram.',
      'Structured discussion and community engagement activities.',
      'Community moderation and response workflows.',
      'Edited video content for social media.',
      'Social media campaigns supporting awareness and engagement.',
      'Partnership and student recruitment support initiatives.',
    ],
    /** Stated rather than counted — which is why it sits below the figures, not among them. */
    impact: [
      'Strengthened the organisation’s social media presence across Facebook and Instagram.',
      'Supported a more structured and engaging online learning community.',
      'Improved consistency in content publishing and audience interaction.',
      'Contributed to student awareness, recruitment and programme onboarding.',
    ],
    results: [
      { num: '10k', label: 'Members' },
      { num: '90%', label: 'Growth' },
      { num: '85%', label: 'Engagement Rate' },
    ],
    /** The figures belong to `caseStudies.js`, which is where they carry the two comparison
     *  charts. The project file states the work and what it changed instead, so it prints neither
     *  the trio nor a sentence claiming none exists. */
    resultsInFile: false,
    media: [],
  },
  {
    id: 'stafi',
    name: 'StaFi Protocol',
    short: 'DeFi · liquid staking',
    logo: '/brand/stafi.png',
    logoAlt: 'StaFi Protocol logo',
    logoFit: 'cover',
    logoWidth: 200,
    logoHeight: 200,
    role: 'Community Manager',
    period: '2024 – 2025',
    platforms: 'Discord • Telegram',
    categories: ['community', 'content'],
    scope: 'Building and managing an active DeFi community through communication, content and engagement.',
    summary:
      'I supported the day-to-day management and growth of StaFi Protocol’s online community, helping members stay informed, participate in discussions and better understand project developments. My work focused on community engagement, project communication and content creation, ensuring that updates and technical information were presented in ways the community could easily follow and engage with.',
    desc: 'Managed community activities and engagement for StaFi Protocol by facilitating discussions, sharing project updates, interacting with members, and encouraging participation. Helped maintain an active, welcoming, and engaging community while strengthening member participation.',
    responsibilities: [
      'Community Engagement: Facilitated discussions, encouraged participation and created opportunities for meaningful interactions among community members.',
      'Community Moderation: Monitored Discord and Telegram channels, responded to member concerns and maintained a welcoming, respectful environment.',
      'Project Communication: Translated project announcements and updates into clear, engaging community posts that kept members informed.',
      'Content Creation: Created memes, GIFs, discussion prompts and educational content to simplify project concepts and encourage engagement.',
      'Member Support: Assisted community members with questions, provided relevant information and helped maintain positive relationships within the community.',
    ],
    deliverables: [
      'Community-focused project update posts.',
      'Engagement prompts and discussion topics.',
      'Memes, GIFs and educational explainers.',
      'Community discussions and member interactions.',
      'AMA follow-ups and communication support.',
    ],
    results: [
      { num: '5K+', label: 'Community Followers' },
      { num: '80%', label: 'Community Growth' },
      { num: '85%', label: 'Engagement Rate' },
    ],
    /** Stated before the figures in the brief; the figures are filed in `caseStudies.js`. */
    impact: [
      'Through consistent community engagement, communication and content initiatives, I contributed to the community’s growth and activity.',
    ],
    resultsInFile: false,
    media: [],
  },
  {
    id: 'dexari',
    name: 'Dexari',
    short: 'Trading product · early access',
    logo: '/brand/dexari.jpg',
    logoAlt: 'Dexari logo',
    logoFit: 'cover',
    logoWidth: 200,
    logoHeight: 200,
    role: 'OG Member · Early Product Tester',
    period: '2024 – 2025',
    platforms: 'Discord • Telegram',
    categories: ['community', 'campaigns', 'growth'],
    scope: 'Early Product Testing, Community Engagement & Brand Support',
    summary:
      'I joined Dexari during its early development stage as an OG community member and product tester. I contributed to the community by testing the trading application, sharing product feedback, identifying usability issues and participating in community initiatives that supported early awareness and engagement.',
    desc: 'Onboarded as an OG member of the Dexari community, where I actively participated in discussions, engaged with community members, and helped keep conversations active. I was also an early tester of the Dexari trading app, using its features and providing feedback by identifying issues, areas for improvement, and aspects of the user experience that needed attention. I also participated in one of Dexari’s community competitions, contributing to the project beyond regular community engagement.',
    responsibilities: [
      'Tested the Dexari trading application during its early development stage.',
      'Identified product defects, usability gaps and areas where the user experience could be improved.',
      'Submitted written feedback to help communicate product issues and improvement opportunities.',
      'Participated in community competitions and engagement initiatives.',
      'Maintained an active presence, contributed to discussions and helped sustain community engagement between product updates.',
    ],
    deliverables: [
      'Early-stage product testing and feedback.',
      'Product and UX improvement suggestions.',
      'Participation in community competitions.',
      'Consistent community engagement and interaction.',
    ],
    results: [
      { num: '600K+', label: 'Platform Trades' },
      { num: '20K', label: 'Competition-Associated Onboards' },
      { num: 'OG', label: 'Community Role Earned' },
    ],
    /** Sits under the figures rather than beside them: the trades and the onboards are the
     *  project's own milestones, and a big number in a portfolio reads as a claim about my work. */
    resultsNote:
      'These figures represent project-level milestones, not results attributed solely to my individual contributions.',
    /** The trio and its caveat stay in `caseStudies.js`. The quote the band carried from Dexari's
     *  product lead has since come off the page, so `quoteInFile` guards nothing today; it stays so
     *  that a quote returning to the band still leaves this file ending on the work, not on praise. */
    resultsInFile: false,
    quoteInFile: false,
    media: [],
  },
  {
    id: 'digishares',
    name: 'DigiShares',
    short: 'Design · private markets',
    logo: null,
    role: 'Visual & Content Design',
    period: null,
    platforms: 'LinkedIn • X (Twitter)',
    categories: ['content', 'brand'],
    summary: 'One square explainer plate: a private-markets story compressed into a single scroll-stopping frame.',
    desc: 'Designed a square social explainer for DigiShares, part of the campaign and infographic output produced across several projects.',
    responsibilities: ['Single-frame explainer design', 'Fitting a dense subject to one square format'],
    deliverables: ['1 social explainer design'],
    results: [],
    archives: ['other-designs'],
    media: [shot('digishares')],
  },
  {
    id: 'syntetika',
    name: 'Syntetika',
    short: 'Web3 launch · day one',
    logo: '/brand/syntetika.png',
    logoAlt: 'Syntetika logo',
    logoFit: 'cover',
    logoWidth: 512,
    logoHeight: 512,
    role: 'OG Role',
    period: '2024 – 2025',
    platforms: 'Discord',
    categories: ['community', 'brand'],
    summary:
      'Day-one member of a launch community, helping the positioning — regulated investment strategies on-chain — survive its first months.',
    desc: 'Joined Syntetika as an OG member during its early launch phase. I actively engaged with the community, participated in discussions, shared project updates, and interacted with other members to help maintain an active and welcoming community. I also stayed involved in early project activities and helped create awareness around Syntetika and its vision of bringing regulated investment strategies on-chain.',
    responsibilities: [
      'Launch-phase engagement and discussion',
      'Awareness of the positioning: regulated strategies on-chain',
      'Sharing project updates in the channels that mattered',
    ],
    deliverables: ['Launch-phase community activity', 'Awareness posts carrying the vision'],
    results: [
      { num: 'OG', label: 'Role Earned' },
      { num: 'Day-1', label: 'Launch Member' },
      { num: 'Active', label: 'Contributor' },
    ],
    media: [],
  },
  {
    id: 'dinari',
    name: 'Dinari',
    short: 'Tokenised equities · Discord',
    logo: '/brand/dinari.png',
    logoAlt: 'Dinari logo',
    logoFit: 'cover',
    logoWidth: 250,
    logoHeight: 250,
    role: 'OG Member · Community Contributor',
    period: '2024 – 2025',
    platforms: 'Discord',
    categories: ['community', 'growth'],
    scope: 'Community Growth, Member Onboarding & Brand Engagement',
    summary:
      'I contributed to Dinari’s early community development through consistent engagement, member support and onboarding assistance. As an active community member, I helped welcome newcomers, introduce them to project-related discussions and share relevant information that encouraged participation. My consistent involvement and contributions to the community earned me the OG role.',
    desc: 'Earned the OG role through consistent engagement in the Dinari Discord community. Actively participated in discussions, interacted with members, shared project-related information, welcomed new members, and contributed to keeping the community active and engaging.',
    responsibilities: [
      'Welcomed new community members and helped them get familiar with the project.',
      'Assisted with onboarding by guiding newcomers and sharing relevant project information.',
      'Participated in discussions and maintained consistent community activity.',
      'Encouraged participation through regular interaction with existing and incoming members.',
      'Supported community visibility and growth through active involvement.',
    ],
    deliverables: [
      'New-member welcomes and onboarding support.',
      'Consistent community participation.',
      'Project information sharing and member guidance.',
      'Relationship building and audience engagement.',
    ],
    results: [
      { num: '2K+', label: 'Community Members' },
      { num: '500', label: 'Members Onboarded' },
      { num: '85%', label: 'Reported Engagement Rate' },
    ],
    /** The community's own activity, not a personal tally — the qualifier is what keeps the trio
     *  honest when it renders as three large numbers in a portfolio. */
    resultsNote: 'These figures represent community-level results and activity during the period.',
    /** Like the five records above it, its trio is filed in `caseStudies.js` rather than in the
     *  spread — and with the case section off the page, nothing prints those figures now. */
    resultsInFile: false,
    media: [],
  },
  {
    id: 'colossus',
    name: 'Colossus',
    short: 'Design · infrastructure',
    logo: null,
    role: 'Visual & Content Design',
    period: null,
    platforms: 'X (Twitter)',
    categories: ['content'],
    summary: 'A single brand-led social plate, built to be posted rather than admired in a deck.',
    desc: 'Designed social creative for Colossus, part of the design output produced across several early-stage projects.',
    responsibilities: ['Brand-led social plate design'],
    deliverables: ['1 social design'],
    results: [],
    archives: ['other-designs'],
    media: [shot('colossus-designs')],
  },
  {
    id: 'junction',
    name: 'Junction',
    short: 'Design · protocol',
    logo: null,
    role: 'Visual & Content Design',
    period: null,
    platforms: 'X (Twitter)',
    categories: ['content', 'brand'],
    summary: 'Square campaign visual holding a protocol message inside an existing identity.',
    desc: 'Designed campaign creative for Junction, inside the project’s existing visual identity.',
    responsibilities: ['Campaign visual within an established identity'],
    deliverables: ['1 campaign design'],
    results: [],
    archives: ['other-designs'],
    media: [shot('junction-design')],
  },
];

/** Flat index of every media item, used by the suite and by the counts below. */
export const projectMedia = projects.flatMap((project) => project.media.filter(Boolean));

/** How many case studies a category actually has. */
export const countFor = (id) => projects.filter((project) => project.categories.includes(id)).length;

/** The categories with no documented project yet: UGC and AI content. */
export const uncatalogued = categories.filter((category) => countFor(category.id) === 0);

/** Every project the category claims, in editorial order. */
export const projectsIn = (id) => projects.filter((project) => project.categories.includes(id));

/**
 * The creative archive underneath the case studies. Three galleries, 105 files —
 * unchanged from the pre-migration site, still opened through GalleryModal.
 */
export const archives = galleries.map((gallery) => ({
  id: gallery.id,
  heading: gallery.heading,
  trigger: gallery.trigger,
  count: gallery.count,
}));
