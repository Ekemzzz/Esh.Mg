/**
 * Site-wide copy and configuration. Text is transcribed verbatim from the
 * legacy single-page site — see legacy/index.html for the original markup.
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

export const hero = {
  line1: 'Community',
  line2: 'Manager',
  desc: 'I help brands build loyal, engaged communities from strategy and launch to daily management and growth. Turning audiences into advocates is what i do best.',
  cvLabel: 'Download CV',
  contactLabel: 'Get in Touch',
  workLabel: 'See My Work',
};

export const heroMetrics = [
  { target: 10, suffix: 'thousand+', label: 'Members Managed' },
  { target: 4, suffix: 'yrs', label: 'Experience' },
  { target: 8, suffix: '+', label: 'Communities Managed' },
];

export const about = {
  titleLead: 'About',
  titleAccent: 'Me',
  titleTail: '...',
  /** `**bold**` spans are rendered as <strong> by ui/richText. */
  paragraphs: [
    'Hi, I\'m **Eshiet Ekemini,** a community manager and growth strategist with **4 years of experience** building passionate, loyal communities for SaaS brands, consumer apps, gaming studios, and Web3 projects.',
    'I believe community is the most powerful growth channel a brand can have. My approach centers on authentic engagement, structured programming, and data-backed decision-making, transforming passive audiences into vocal brand advocates.',
    'From community platform selection and launch, to ambassador programs and cross-platform content calendars, I own the full community lifecycle and work as a true partner to the brands I serve.',
    'Beyond community management, I also have experience building and maintaining websites and web applications. I help brands keep their websites updated, functional, and aligned with their goals while supporting their overall digital presence.',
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

export const aboutPills = [
  'Community Management',
  'Social Media Management',
  'Content Creation',
  'Ambassador Programs',
  'Partnerships & Collaborations',
  'Analytics & Reporting',
  'Website & Community Platform Management Development',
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
};

export const contactSection = {
  titleLead: 'Let\'s build something',
  titleAccent: 'together',
  titleTail: '.',
  paragraphs: [
    'Whether you need a fractional community manager, want to launch a new community from scratch, or need help scaling an existing one, I\'d love to hear about your project.',
    'I typically respond within 24 hours. Let\'s find out if we\'re a good fit.',
  ],
  form: {
    heading: 'Send a message',
    name: 'Your name',
    email: 'Email address',
    subject: 'Subject',
    message: 'Tell me about your community',
    submit: 'Open in Mail App',
    note: 'This opens your mail app with the message ready to send — nothing is stored or sent automatically.',
  },
};

export const lightboxAria = {
  dialog: 'Design viewer',
  close: 'Close',
  prev: 'Previous design',
  next: 'Next design',
};
