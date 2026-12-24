/**
 * The CV.
 *
 * The header, summary, core skills, platform line and website are transcribed from
 * `public/cv/eshiet-ekemini-cv.pdf` — the same file the hero's download button offers — so that
 * the page can show the document instead of only offering it, and so `smoke.mjs` can hold the two
 * together: the file facts below are checked against the bytes on disk.
 *
 * The five experience rows are the exception, and have been since they were rewritten to the
 * fuller wording this site keeps: they are the same roles, dates, channels and sentences the
 * Experience timeline prints, while the PDF still carries each engagement as two shorter lines.
 * `smoke.mjs` therefore checks the rows against the timeline rather than against the document, and
 * the note under the file facts says so out loud. Nothing here is invented — but this section is
 * no longer a transcription of the downloadable file, only the same résumé told at length.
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
 * PROFESSIONAL EXPERIENCE — five entries, in the order the CV prints them, in the wording the
 * Experience timeline uses (`LAskills` is how the portfolio record spells it too). The strings are
 * deliberately duplicated from `experience.js` rather than imported: the two sections are allowed
 * to drift apart, so an edit to one will not follow the other — which is exactly why the note under
 * the file facts states that they currently match. The last entry is the one line covering two early
 * community roles, and it keeps `grouped` so both anchors stay reachable.
 */
export const cvExperience = [
  {
    id: 'laskill',
    org: 'LAskills',
    platforms: 'Facebook · Instagram',
    role: 'Social Media & Digital Growth Manager',
    period: '2025 – 2026',
    points: [
      'Managed and engaged the online learning community through structured discussions, moderation workflows, and recurring engagement activities.',
      'Monitored community interactions, reviewed member contributions, and responded to enquiries while maintaining a positive, organised, and supportive online environment.',
      'Developed platform-specific social media strategies and monthly content calendars aligned with organisational goals and audience needs.',
      'Created and edited engaging video content to support learning, increase audience engagement, and strengthen the organisation’s online presence.',
      'Built strategic partnerships and supported student recruitment initiatives, onboarding tech enthusiasts and creatives into LAskills training programmes.',
    ],
  },
  {
    id: 'chaindustry',
    org: 'Chaindustry',
    platforms: 'Telegram · Facebook · WhatsApp',
    role: 'Community, Social Media & Brand Manager',
    period: '2024 – 2026',
    points: [
      'Managed the brand’s online presence across social media platforms, overseeing content planning, review and publishing to maintain consistent and engaging communication.',
      'Developed compelling brand narratives, positioning statements and marketing campaigns to strengthen brand identity and audience engagement.',
      'Created engaging video content and promotional materials to support new training sessions, programmes and marketing campaigns.',
      'Moderated and managed Telegram, Facebook and WhatsApp communities, overseeing member onboarding, responding to enquiries and maintaining a safe, welcoming and active environment.',
    ],
  },
  {
    id: 'laos-network',
    org: 'LAOS Network',
    platforms: 'Discord · Telegram',
    role: 'Community, Social Media & Brand Manager',
    period: '2024 – 2026',
    points: [
      'Created and shared engaging community content, encouraged member participation, and maintained an active and welcoming community environment.',
      'Coordinated a Zealy campaign and leveraged polls, games, and interactive content to increase community engagement and participation.',
      'Developed brand voice and messaging guidelines to ensure consistent communication of the project’s identity across community channels.',
      'Produced engaging visual and multimedia content, including graphics, memes, GIFs, and videos, aligned with the project’s goals and vision.',
      'Managed project communications across social channels, shared updates, responded to community enquiries, and ensured information was communicated clearly and consistently.',
    ],
  },
  {
    id: 'stafi',
    org: 'StaFi Protocol',
    platforms: 'Discord · Telegram',
    role: 'Community & Communications Manager',
    period: '2025',
    points: [
      'Facilitated community discussions, shared project updates, encouraged member participation and supported the growth of an active online community.',
      'Monitored Discord and Telegram channels, addressed member concerns, enforced community guidelines and maintained a respectful and engaging environment.',
      'Supported clear and consistent communication between the project and its community, helping to build positive relationships and keep members informed.',
      'Created engaging community-focused content, including memes, GIFs and educational explainers, to communicate project updates, simplify concepts and drive engagement.',
    ],
  },
  {
    id: 'dinari',
    org: 'Dinari & Dexari',
    platforms: 'Discord · Telegram',
    role: 'Early Brand, Campaign & Community Experience',
    period: '2024 – 2025',
    /* The two engagements this one line stands for, keyed to the anchors of the single
       timeline row that covers them. */
    grouped: [
      { id: 'dinari', name: 'Dinari' },
      { id: 'dexari', name: 'Dexari' },
    ],
    points: [
      'Supported social media campaigns and brand awareness by welcoming community members, sharing project updates, communicating product information and encouraging audience engagement.',
      'Contributed to brand development and community visibility through consistent communication, product awareness initiatives and participation in community activities.',
      'Tested the Dexari trading app during its early development stage, provided product feedback, reported issues and participated in community competitions.',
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
  /* Says what the section is, without claiming the rows below are the file's own lines — they are
     the same engagements at the site's fuller length. The last sentence of the note finishes that
     thought under the file facts. */
  sub: 'The CV the button above the fold offers, set out here so you can read it before you download it. The roles carry the fuller wording this site keeps.',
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
  note: 'Roles, platforms, dates and duties here match the Experience section above word for word. Two differences from the record are deliberate: the CV lists Dinari and Dexari as one line, and it does not list Syntetika, which the portfolio record does. The downloadable PDF keeps each engagement shorter than the wording here.',
};
