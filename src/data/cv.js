/**
 * The CV.
 *
 * Transcribed from `public/cv/eshiet-ekemini-cv.pdf` — the same one words the hero's
 * download button — so that the page can show the document instead of only offering it,
 * and so `smoke.mjs` can hold the two together: the file facts below are checked against
 * the bytes on disk, and the experience rows are checked against the portfolio record.
 *
 * The PDF is a text-based one page (ReportLab), not a scan: it parses in an applicant
 * tracking system, which is worth saying out loud on a page that asks people to download it.
 */

import { cvUrl } from './links.js';

/** The file as it sits in `public/cv/`. `bytes` is asserted against disk by smoke. */
export const cvFile = {
  url: cvUrl,
  filename: 'Eshiet-Ekemini-CV.pdf',
  label: 'Download the CV',
  format: 'PDF',
  pages: 1,
  bytes: 66431,
  updated: '17 October 2026',
};

/** The header block, as printed. */
export const cvHeader = {
  name: 'Eshiet Ekemini',
  title: 'Social Media Manager',
  contact: [
    '+234 906 628 7219',
    'ekemini456@gmail.com',
    'Nigeria (Remote)',
    'x.com/ekemini58110',
    'linkedin.com/in/ekemini-eshiet-864910336',
  ],
};

export const cvSummary =
  'Social media and community professional with experience managing and growing online communities for learning, technology and Web3 brands across Facebook, Instagram, Telegram and Discord. Skilled in creating engaging content, planning and running campaigns and community challenges, tracking participation, and communicating clearly in writing to keep audiences active and engaged.';

/** CORE SKILLS — seven lines, verbatim. */
export const cvSkills = [
  'Social Media Management (Facebook, Instagram, X, Telegram, Discord etc.)',
  'Copywriting and Content Creation',
  'Content Planning and Campaign Coordination',
  'Community Engagement and Audience Growth',
  'Community Moderation and Member Support',
  'Clear Written Communication',
  'Building and Managing Websites',
];

/**
 * PROFESSIONAL EXPERIENCE — five entries, in the order the CV prints them, with its own
 * spellings kept (`LAskills`, which is how the portfolio record names it too). The fourth
 * entry is how the CV groups the two early community roles: one line, one date, two
 * organisations.
 */
export const cvExperience = [
  {
    id: 'laskill',
    org: 'LAskills',
    platforms: 'Facebook, Instagram',
    role: 'Community Manager',
    period: '2025 – 2026',
    points: [
      'Managed and engaged an online learning community through structured discussions, moderation workflows and recurring engagement activities',
      'Responded to member questions and reviewed community contributions to keep the space constructive and organised',
    ],
  },
  {
    id: 'chaindustry',
    org: 'Chaindustry',
    platforms: 'Telegram, Facebook',
    role: 'Community & Social Manager',
    period: '2024 – 2026',
    points: [
      'Managed a technology-focused online community and reviewed content before sharing it with members',
      'Created and coordinated community challenges, monitored participation and adjusted activities to support engagement goals',
    ],
  },
  {
    id: 'laos-network',
    org: 'LAOS Network',
    platforms: 'Discord, Telegram',
    role: 'Community Moderator',
    period: '2024 – 2026',
    points: [
      'Coordinated a Zealy campaign and used polls, games and community content to encourage participation',
      'Moderated discussions across two platforms and communicated project information clearly to support consistent community activity',
    ],
  },
  {
    id: 'stafi',
    org: 'StaFi Protocol',
    platforms: 'Discord, Telegram',
    role: 'Community Manager',
    period: '2024 – 2025',
    points: [
      'Facilitated discussions, shared project updates and supported member participation in an active online community',
      'Helped maintain clear communication and a respectful environment across community channels',
    ],
  },
  {
    id: 'dinari',
    org: 'Dinari and Dexari',
    platforms: 'Discord, Telegram',
    role: 'Early Community Roles',
    period: '2025',
    /* The two engagements this one line stands for, keyed to the anchors of the single
       timeline row that covers them. */
    grouped: [
      { id: 'dinari', name: 'Dinari' },
      { id: 'dexari', name: 'Dexari' },
    ],
    points: [
      'Welcomed community members, shared project information and helped build awareness of emerging digital products',
      'Tested the Dexari trading app at an early stage and reported product feedback',
    ],
  },
];

/** PLATFORMS AND LANGUAGE + WEBSITE. */
export const cvPlatforms = ['Facebook', 'Instagram', 'X', 'Telegram', 'Discord', 'GitHub'];
export const cvLanguage = 'English';
export const cvWebsite = 'moderator-website.vercel.app';

/** Copy for the section. */
export const cvSection = {
  titleLead: 'The CV, on',
  titleAccent: 'one page',
  titleTail: '.',
  sub: 'The same document the button above the fold offers, printed here so you can read it before you download it.',
  labels: {
    summary: 'Professional summary',
    skills: 'Core skills',
    experience: 'Professional experience',
    platforms: 'Platforms and language',
    website: 'Website',
    details: 'About the file',
    grouped: 'listed as one line',
  },
  details: [
    { key: 'Format', value: `${cvFile.format} · ${cvFile.pages} page · ${(cvFile.bytes / 1024).toFixed(0)} kB` },
    { key: 'Updated', value: cvFile.updated },
    {
      key: 'Selectable text',
      value: 'Written as text, not an image — applicant tracking systems can read it',
    },
  ],
  note: 'Roles, platforms and dates here match the Experience section above. Two differences are deliberate: the CV groups Dinari and Dexari into one 2025 line, and it does not list Syntetika, which the portfolio record does.',
};
