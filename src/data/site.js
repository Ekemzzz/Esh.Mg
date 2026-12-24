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

/**
 * The five sections, in the order the page meets them. One list, two renderings:
 * the hero's rail while the first screen fills the viewport, and the fixed header
 * after it (components/layout/Navbar.jsx).
 *
 * `href` is where the item takes you, `id` is the section it is named for, and `spy` is the
 * list of ids that keep it lit. Work opens on the experience timeline rather than the
 * portfolio mosaic, because the engagements come before the artefacts and the two run
 * together — so it carries both, and the underline holds across the chapter instead of
 * dropping out between its halves.
 */
export const navLinks = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Work', href: '#experience', id: 'work', spy: ['experience', 'work'] },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

/**
 * The first screen. Copy is sentence case throughout: `label-caps` and
 * `.hero-rail-link` uppercase it visually, which keeps the accessible names a
 * screen reader hears from being spelled out letter by letter.
 */
export const hero = {
  /**
   * Four editorial lines. The sentence carries four clauses, which is one more than
   * the column can hold at a size that still outranks `text-display-3` — so the first
   * clause takes two lines, breaking after "Media" and handing "Platforms," to the
   * line that also carries the second clause. The break before the italic still falls
   * after the ampersand. `--text-hero` is sized against the widest of these four lines
   * ("Platforms, Create Content,", ~11.03em) inside the 50rem column the headline owns.
   */
  lines: ['I Manage Social Media', 'Platforms, Create Content,', 'Build Brands &'],
  accent: 'Drive Digital Growth',
  tail: '.',
  desc: 'Helping businesses and digital brands strengthen their online presence, create engaging content, build thriving communities and execute impactful digital strategies.',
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
 * The About feature. The heading is the plain section label the nav already uses;
 * the name is carried by the plate caption, and the professional identity lives in
 * `role`, the standfirst directly beneath the heading.
 */
export const about = {
  titleLead: 'About',
  titleAccent: 'Me',
  titleTail: '',
  /** Set in the serif at display size; this is the introduction the section owes. */
  role: 'Social Media Management, Content Creation, Digital Marketing, Software Development',
  /** The plate carries a caption rather than a repeated name-and-role block. */
  caption: 'Eshiet Ekemini · Africa',
  /** `**bold**` spans are rendered as <strong> by ui/richText. */
  paragraphs: [
    'I’m a Digital Marketing, Social Media & Growth Specialist with over 4 years of experience managing and growing online platforms, building communities, and creating content that aligns with brands’ goals, visions and target audiences.',
    'My creative experience spans video content, graphics, carousels, memes, GIFs and AI-generated content. Through strategic social media management and consistent content creation, I’ve helped digital brands strengthen their online presence, connect with their audiences and achieve their growth objectives.',
    'I’ve also managed and moderated online communities, contributing to a combined community growth of **approximately 30,000 members**. Beyond managing brands and communities, I actively build my personal online presence by consistently creating and sharing content, growing my audience and improving engagement across my social platforms.',
    'Beyond social media and content, I have a technical side. I build and maintain websites and develop workflow automations that help online businesses and communities streamline operations, improve efficiency and simplify repetitive tasks.',
    'I enjoy bringing creativity, strategy and technology together to help businesses and digital brands build stronger online identities, connect with the right audiences and grow.',
  ],
  /** The biography's proof: seven disciplines, set as a numbered index. */
  factsTitle: 'The details',
  experienceTitle: 'Where I work',
  experience: [
    {
      title: 'Social Media Management',
      note: 'I manage various social media platforms, including X, LinkedIn, TikTok, Facebook, Instagram, and Telegram. My responsibilities include creating and publishing engaging content, responding to user enquiries and complaints professionally, managing online interactions, and maintaining positive relationships with audiences.',
    },
    {
      title: 'Content Creation',
      note: 'I create content that aligns with a project’s vision and goals, ranging from regular video content and AI-generated videos to GIFs, memes, graphics, carousels, and more.',
    },
    {
      title: 'Community Management',
      note: 'I manage online communities through effective member onboarding, moderation, conflict resolution, engagement, and relationship building.',
    },
    {
      title: 'Digital Marketing',
      note: 'I develop and execute data-driven marketing campaigns focused on increasing brand awareness, attracting customers, driving conversions and improving retention.',
    },
    {
      title: 'Brand Communications',
      note: 'I help brands maintain a consistent voice, communicate effectively with their audiences, and build a strong brand identity across channels.',
    },
    {
      title: 'Growth Strategy',
      note: 'I develop and execute growth strategies to increase account visibility, grow audiences, improve engagement and drive measurable results. I track key performance indicators (KPIs), analyse performance and optimise strategies through consistent content publishing, referral programmes, ambassador initiatives and strategic partnerships.',
    },
    {
      title: 'AI & Workflow Automation',
      note: 'I leverage AI tools and automation technologies to streamline workflows, simplify repetitive tasks, improve productivity and enhance content creation. I also explore and build AI-powered tools and automated workflows that make social media management, content production, community engagement and digital marketing more efficient.',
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

/** Marquee strip — 18 items, rendered twice for a seamless loop. */
export const skills = [
  'Social Media Management',
  'Content Creation',
  'Content Strategy',
  'Brand Development',
  'UGC Creation',
  'Video Editing',
  'AI Content Creation',
  'Community Management',
  'Community Growth',
  'Digital Marketing',
  'Campaign Management',
  'Growth Strategy',
  'Public Relations',
  'Influencer Partnerships',
  'Audience Engagement',
  'Analytics & Reporting',
  'Content Production',
  'Brand Storytelling',
];

export const platforms = [
  { name: 'Discord', level: 100 },
  { name: 'Telegram', level: 92 },
  { name: 'X (Twitter)', level: 89 },
  { name: 'Facebook', level: 74 },
  { name: 'LinkedIn', level: 89 },
  { name: 'TikTok', level: 90 },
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
 * The sections below the fold that the top nav does not name, in document order. The footer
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
