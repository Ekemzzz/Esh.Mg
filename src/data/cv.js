/**
 * The CV.
 *
 * `public/cv/eshiet-ekemini-cv.pdf` — the file the header's item and the hero's link both offer — is the
 * résumé as it stands: two A4 pages, ReportLab, selectable text, dated with `cvFile.updated`. Nothing is
 * typed out of it by hand: `smoke.mjs` decodes the file's content streams and requires every string in
 * this module to be inside it, and the copy this site has given up to be absent from it. The record and
 * the download are held to the same text, which is the pair that used to drift.
 *
 * The section that printed this on the page is no longer mounted (see App.jsx), but the module is not
 * dead copy: smoke renders `sections/CV.jsx` on its own and runs the same parity checks over it, so the
 * sheet stays the document the download is measured against. A line changed here still has to be
 * re-exported into the file — otherwise the suite fails, as it does if the file is swapped without the
 * data. The file's own facts — format, length, size and date — are fields the sheet prints under its
 * button, and `bytes`, `pages` and the header are asserted against the file on disk, so replacing the
 * PDF means updating them. `.gitattributes` keeps the file byte-exact through a checkout.
 */

import { cvUrl } from './links.js';

/** The file as it sits in `public/cv/`. `bytes` and `pages` are asserted against disk by smoke. */
export const cvFile = {
  url: cvUrl,
  filename: 'Eshiet-Ekemini-CV.pdf',
  /* The one wording every route to the file uses — the header item and the hero's link. The hero carried
     these same words in its own field until they were unified, and the CV section that used to print them
     on a button of its own is no longer mounted. */
  label: 'Download CV',
  format: 'PDF',
  pages: 2,
  bytes: 6574,
  updated: '24 December 2026',
};

/**
 * The header block as the document prints it. The country and the remote-work claim are gone from both
 * the page and the file — the decode in `smoke.mjs` is what proves the file's side of that; nothing on
 * the site names a country or offers remote working, and the About facts keep `Location: Africa` and
 * `Timezone: GMT+1 / Flexible hours`.
 */
export const cvHeader = {
  name: 'Eshiet Ekemini',
  title: 'Social Media Manager',
  contact: [
    '+234 906 628 7219',
    'ekemini456@gmail.com',
    'x.com/ekemini58110',
    'linkedin.com/in/ekemini-eshiet-864910336',
  ],
};

/* The summary as the document has it. The platforms the earlier one named (Facebook, Instagram,
   Telegram, Discord) are still listed, in the `Platforms:` row at the foot of the sheet. The terminal
   full stop is in the file, so it is in the page copy too. */
export const cvSummary =
  'Social Media and Digital Growth Specialist with experience managing social media platforms, building online communities, developing brand communication strategies and executing digital campaigns across education, technology, SaaS and Web3 industries. Skilled in social media strategy, content creation, campaign coordination, community management, audience engagement and growth initiatives. Experienced in developing content calendars, producing multimedia content, coordinating partnerships, supporting audience acquisition and monitoring performance metrics to improve engagement and digital visibility. Proficient in managing communities across the different social media platforms.';

/** CORE SKILLS — sixteen lines, the current list rather than the document's seven. The old first
 *  line named the platforms in brackets; that list lives in `cvPlatforms` and still prints. */
export const cvSkills = [
  'Social Media Management & Strategy',
  'Social Media Campaign Planning & Execution',
  'Content Strategy, Planning & Creation',
  'Copywriting & Brand Communications',
  'Community Management & Engagement',
  'Community Moderation & Conflict Resolution',
  'Audience Growth & Acquisition',
  'Digital Marketing & Brand Development',
  'Growth Strategy & Performance Tracking',
  'KPI Monitoring & Social Media Analytics',
  'Referral, Ambassador & Partnership Programmes',
  'Video Editing & Multimedia Production',
  'AI-Assisted Content Creation',
  'Member Onboarding & Relationship Management',
  'Website Building & Management',
  'Cross-Platform Social Media Management',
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

/** PLATFORMS — the last row of the sheet, and the file's last line. The six names are the ones the
 *  platform tiles carry, GitHub included no longer: the document lists TikTok in its place, and
 *  LinkedIn is the tile this row leaves out. The document prints no `Language:` line and no website
 *  line either, so `English` reaches the page only through About's fact ledger and the address only
 *  through the browser's own URL. */
export const cvPlatforms = ['Facebook', 'Instagram', 'X', 'Telegram', 'Discord', 'TikTok'];

/** Copy for the sheet — which `sections/CV.jsx` renders, and the page no longer mounts. */
export const cvSection = {
  titleLead: 'The CV, on',
  /* Used to read `one page`, which the download no longer supports: the document is two pages, and
     the row under the button says so. "this page" keeps the claim about where the résumé is being
     read — set out here rather than only inside a file — and leaves the length to the facts row. */
  titleAccent: 'this page',
  titleTail: '.',
  /* Says what the sheet is. It used to have to warn that the file behind the button was an older
     printing of the same résumé; the download is current now, so the line only has to say the two are
     the same document rather than promise a transcription. */
  sub: 'The résumé as it reads today, set out here so you can read it before you download it. The PDF behind the button is the same document, in the same words.',
  labels: {
    summary: 'Professional summary',
    skills: 'Core skills',
    experience: 'Professional experience',
    platforms: 'Platforms',
    grouped: 'listed as one line',
  },
  /* The aside that used to sit beside the sheet is gone: it held a three-row description of the
     file (format, updated, selectable text) and a note reconciling the page with the record. The
     button row above the sheet still prints the first two, the `Selectable text` claim is stated
     nowhere on the page now, and neither is the fact that Syntetika is absent from the CV. */
};
