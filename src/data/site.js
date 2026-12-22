/**
 * Site-wide copy and configuration. Text is transcribed verbatim from the
 * pre-migration single-page site, which is archived in the git history.
 */
export const site = {
  brand: 'Esh.Mg',
  name: 'Eshiet Ekemini',
  initials: 'Ek',
  role: 'Community Manager',
  url: 'https://moderator-website.vercel.app',
  title: 'Esh.Mg — Eshiet Ekemini, Community Manager',
  /** Shown in the tab when the visitor switches away, like the legacy site did. */
  blurTitle: 'Come back — let\'s build your community',
  copyright: '© 2026 Eshiet Ekemini; Community Manager',
};

export const navLinks = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

/**
 * The first screen. Copy is sentence case throughout: `label-caps` and
 * `.hero-rail-link` uppercase it visually, which keeps the accessible names a
 * screen reader hears from being spelled out letter by letter.
 */
export const hero = {
  /** The rail's three elements: the wordmark, one way down, one way across. */
  rail: {
    learn: 'Learn more',
    social: 'Social media & creative',
  },
  /**
   * Set as three editorial lines. The break falls after the ampersand so the
   * closing line is the longest and carries the italic — see `--text-hero`,
   * which is sized so this measure cannot overflow its column.
   */
  lines: ['I Build Brands,', 'Create Content &'],
  accent: 'Drive Digital Growth',
  tail: '.',
  desc: 'Helping businesses and digital brands build strong online identities, create engaging content, grow communities and execute impactful digital strategies.',
  workLabel: 'Explore My Work',
  contactLabel: 'Get In Touch',
  cvLabel: 'Download CV',
};

export const heroMetrics = [
  { target: 10, suffix: 'thousand+', label: 'Members Managed' },
  { target: 4, suffix: 'yrs', label: 'Experience' },
  { target: 8, suffix: '+', label: 'Communities Managed' },
];

/**
 * The About feature. The heading is the name — a magazine opener — and the
 * professional identity lives in `role`, the standfirst directly beneath it,
 * because "About Me" says nothing a reader cannot guess from the URL.
 */
export const about = {
  titleLead: 'Ekemini',
  titleAccent: 'Eshiet',
  titleTail: '',
  /** Set in the serif at display size; this is the introduction the section owes. */
  role: 'Digital Marketing, Content & Growth Specialist',
  since: 'Four years · SaaS, consumer apps, gaming and Web3',
  /** The plate carries a caption rather than a repeated name-and-role block. */
  caption: 'Eshiet Ekemini · Africa',
  /** `**bold**` spans are rendered as <strong> by ui/richText. */
  paragraphs: [
    'I build the parts of a brand that people actually touch: the strategy behind it, the content that carries it, the community that repeats it and the reporting that proves it worked.',
    'Four years in, that has meant running daily social presence for tech and Web3 projects, designing campaign visuals and memes that travel on their own, moderating communities of up to **30,000 members**, and turning all of it into numbers a founder can read. My approach is authentic engagement, structured programming and data-backed decisions — audiences that passively follow become people who advocate.',
    'I also build and maintain the websites around a community, so the campaign, the conversation and the landing page all say the same thing.',
  ],
  /** The biography's proof: six disciplines, set as a numbered index. */
  factsTitle: 'The details',
  experienceTitle: 'Where I work',
  experience: [
    {
      title: 'Social Media Management',
      note: 'Calendar, copy, design and publishing — plus the replies after it.',
    },
    {
      title: 'Content Creation',
      note: 'Explainers, infographics, memes and threads written for each platform.',
    },
    {
      title: 'Community Management',
      note: 'Onboarding, moderation, programming and conflict resolution at scale.',
    },
    {
      title: 'Digital Marketing',
      note: 'Campaigns measured against signups, onboards and retention — not likes.',
    },
    {
      title: 'Brand Communications',
      note: 'Voice, positioning and announcements kept consistent across channels.',
    },
    {
      title: 'Growth Strategy',
      note: 'Referral, ambassador and partnership programmes that compound.',
    },
  ],
  facts: [
    { label: 'Location', value: 'Africa', icon: 'MapPin' },
    { label: 'Availability', value: 'Full-time & Part-time roles', icon: 'Briefcase' },
    { label: 'Languages', value: 'English', icon: 'Languages' },
    { label: 'Timezone', value: 'GMT+1 / Flexible hours', icon: 'Clock' },
  ],
  platformTitle: 'Platform Expertise',
};

/** Marquee strip — 11 items, rendered twice for a seamless loop. */
export const skills = [
  'Community Management',
  'Community Growth',
  'Content Planning',
  'Social Media Mgt',
  'Community Events Planning',
  'Web3 Communities',
  'Partnerships and Collabs',
  'Analytics & Reporting',
  'Website Management',
  'Ambassador Programs',
  'Crisis Management',
];

export const platforms = [
  { name: 'Discord', level: 100 },
  { name: 'Telegram', level: 92 },
  { name: 'X (Twitter)', level: 89 },
  { name: 'Facebook', level: 74 },
  { name: 'LinkedIn', level: 89 },
];

export const contentSection = {
  titleLead: 'Content I\'ve',
  titleAccent: 'created',
  titleTail: '.',
  sub: 'A selection of 50+ explainers, infographics, and campaign visuals designed for LAOS Network and other projects.',
  /** Bridges the six plates to the three archive triggers below them. */
  archiveLead: 'Each plate above is a single file from one of those three archives — open a gallery to see the set it came from.',
  /** Points the archive at the written cases, the way Work points at this archive. */
  casesLead: 'The plan behind these — the objectives, how the work was run, what was reported afterwards — is written up in',
  casesCta: 'five case studies',
};

export const impactSection = {
  titleLead: 'Numbers behind the',
  titleAccent: 'results',
  titleTail: '.',
};

export const toolsSection = {
  titleLead: 'Platforms &',
  titleAccent: 'tools',
  titleTail: 'I use.',
  sub: 'Where I work, and what I make the work with — each line saying how it can be checked.',
};

export const testimonialsSection = {
  titleLead: 'What clients',
  titleAccent: 'say',
  titleTail: '.',
  sub: 'Unedited, and attached to the engagement each one is about.',
};

/**
 * The sections below the fold that the top nav does not carry, in document order. The footer
 * links these as "On this page"; every entry has to be a real `id` in the rendered markup,
 * which is why the impact band is absent — it is a <section> with an `aria-labelledby` but no
 * anchor target of its own.
 */
export const pageSections = [
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Creative archive', href: '#content', id: 'content' },
  { label: 'Case studies', href: '#cases', id: 'cases' },
  { label: 'Tools', href: '#tools', id: 'tools' },
  { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
  { label: 'CV', href: '#cv', id: 'cv' },
];

/**
 * The colophon. Four columns of the same weight, so it reads as an index back into the page
 * rather than as a second nav; the social marks stay at the bottom with the copyright.
 */
export const footer = {
  standfirst: 'Community, content and growth work for Web3 and consumer brands — planned, posted, moderated and reported back on.',
  columns: {
    navigate: 'Navigate',
    page: 'On this page',
    services: 'Services',
    direct: 'Direct',
  },
  social: 'Elsewhere',
  backToTop: 'Back to top',
  /** One text link, not a fourth button — the page already has four. */
  cta: 'Have a project in mind? Start a brief',
};

export const lightboxAria = {
  dialog: 'Design viewer',
  close: 'Close',
  prev: 'Previous design',
  next: 'Next design',
};
