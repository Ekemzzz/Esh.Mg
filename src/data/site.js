/**
 * Site-wide copy and configuration. Text is transcribed verbatim from the
 * pre-migration single-page site, which is archived in the git history.
 */
import { cvFile } from './cv.js';
import { cvUrl } from './links.js';

export const site = {
  brand: 'Esh.Mg',
  name: 'Eshiet Ekemini',
  initials: 'Ek',
  /* The identity the page leads with. Renamed to *Social Media Manager* on instruction; the title an
     engagement record carries (see `projects.js`) is a past role and stays as it was written. These
     three strings and the five in `index.html` are one claim, so they move together — smoke holds the
     shell to `site.title` because nothing else keeps them from drifting apart. */
  role: 'Social Media Manager',
  url: 'https://moderator-website.vercel.app',
  title: 'Esh.Mg — Eshiet Ekemini, Social Media Manager',
  /** Shown in the tab when the visitor switches away, like the legacy site did. */
  blurTitle: 'Come back — let\'s build your community',
  copyright: '© 2026 Eshiet Ekemini; Social Media Manager',
};

/**
 * The five section routes, in the order the page meets them. The footer's Navigate column renders this
 * list on its own; both navs — the hero's rail while the first screen fills the viewport, and the fixed
 * header after it (components/layout/Navbar.jsx) — render `navItems` below, which is this list plus the
 * résumé.
 *
 * `href` is where the item takes you, `id` is the section it is named for, and `spy` is the
 * list of ids that keep it lit — an item whose chapter runs across two sections names both.
 * Work is labelled for the portfolio but lands on the experience timeline, because the
 * portfolio index is no longer mounted; its `id` and `href` are the same section now, so it
 * needs no `spy` list and the underline simply holds across the engagement rows.
 */
export const navLinks = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Work', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

/**
 * The sixth item, after Contact: the résumé itself. It stays out of `navLinks` — the footer's Navigate
 * column renders that list, and a link that leaves the page does not belong among the five section
 * anchors. The two navs that do render *this* list are the fixed header and, while the first screen is
 * up, the hero rail, which is the page's only navigation until the header returns; both offer the file
 * the same way, and the hero's own action row links to it a third time below the fold of the rail.
 * With the CV section taken off the page, that is every route the document has.
 *
 * `spy: []` keeps the travelling underline off it: this is not a section, and no scroll position is
 * ever *on* it, so lighting it would claim the visitor is somewhere they are not. `download` is what
 * makes the click save the file under the recruiter-readable name instead of opening it in a tab —
 * the same attribute the hero's link carries, for the same reason, and the attribute the fill rule in
 * chrome.css keys on. `id` is a list key only: there is no `#cv` anchor on the page any more.
 */
export const navCv = {
  label: cvFile.label,
  href: cvUrl,
  id: 'cv',
  spy: [],
  download: cvFile.filename,
};

/** What the fixed header and the hero rail render: the five sections, then the download. */
export const navItems = [...navLinks, navCv];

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
  /* The CV link in the action row reads `cvFile.label`, the same string the header item uses, so the
     wording cannot disagree between the two routes to the file. The CV section that used to carry a
     third copy of it is no longer mounted. */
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
  /* Names the kinds of output rather than a count: the counts this archive actually holds
     (54 designs, 46 memes, 5 other project designs) print on the three triggers below it. */
  sub: 'Created a variety of digital content, including AI-generated videos and images, short-form videos, graphic designs, and memes and gifs and other visual content tailored for different platforms and audiences.',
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
};

export const testimonialsSection = {
  titleLead: 'What clients',
  titleAccent: 'say',
  titleTail: '.',
  /* The sentence that used to sit under the heading — that the quotes were unedited and attached
     to their engagements — has been deleted, so the band opens straight on the rule the way the
     other no-lede sections do. Both claims are still true of the data: `smoke.mjs` holds each
     quote to it word for word, and every card prints the client and role the quote is about. */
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
  { label: 'Tools', href: '#tools', id: 'tools' },
  { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
];

/**
 * The colophon. Four columns of the same weight, so it reads as an index back into the page
 * rather than as a second nav; the social marks stay at the bottom with the copyright.
 */
export const footer = {
  /* The standfirst that used to sit under the name and role is gone by instruction, key and all: the
     colophon opens on the identity line and goes straight to the route into the form. */
  columns: {
    navigate: 'Navigate',
    page: 'On this page',
    services: 'Services',
    direct: 'Direct',
  },
  /* No `social` label: the word that used to stand before the footer's marks is gone by instruction,
     key and element both. */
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
