/**
 * The Services index — 11 professional roles, grouped into five disciplines.
 *
 * Written as an index rather than a grid of capability cards: each discipline is a
 * numbered section whose rail is type only — numeral, title, one-line position — and
 * each role is a ruled row carrying a description, the services provided under it and
 * the projects where it has already been done. No plates: the five statements are the
 * section's voice, and an image beside one competes with it.
 */

export const servicesSection = {
  titleLead: 'Services I',
  titleAccent: 'Offer',
  titleTail: '',
  /** One sentence and one link to close the index. No fourth button. */
  footLead: 'The index is what I do most, not a ceiling —',
  footLink: 'ask about the brief you actually have',
};

export const serviceGroups = [
  {
    id: 'social-brand',
    title: 'Social Media & Brand Management',
    statement: 'One voice, showing up everywhere, on schedule.',
    roles: [
      {
        name: 'Social Media Manager',
        summary: 'Owns the day-to-day presence end to end: plan, publish, respond, report.',
        services: [
          'Channel strategy and monthly content calendars',
          'Daily publishing across X, Instagram, Facebook, LinkedIn and TikTok',
          'Comments, DMs and mentions answered inside a working day',
          'Engagement reporting, with what to change next',
        ],
        examples: ['Chaindustry', 'LASkill', 'LAOS Network'],
      },
      {
        name: 'Social Media Campaign Manager',
        summary: 'Builds a campaign from brief to post-mortem and runs it against a number.',
        services: [
          'Concept, messaging frame and campaign architecture',
          'Quests, challenges and Zealy-style task flows',
          'Creative production, rollout schedule and amplification plan',
          'Live tracking, then a written post-mortem',
        ],
        examples: ['LAOS Network', 'Cere'],
      },
      {
        name: 'Brand Manager',
        summary: 'Holds the voice and the visual system together while everything scales.',
        services: [
          'Voice, tone and messaging guidelines',
          'Visual consistency across posts, decks, banners and landing pages',
          'Launch narratives and positioning statements',
          'Reputation monitoring and crisis response',
        ],
        examples: ['StaFi Protocol', 'Syntetika'],
      },
    ],
  },
  {
    id: 'content-production',
    title: 'Content Creation & Production',
    statement: 'Written for the platform it lands on, never reshaped by accident.',
    roles: [
      {
        name: 'Content Creator',
        summary: 'Original pieces that explain a product and give people something to react to.',
        services: [
          'Explainers, threads and long-form posts',
          'Infographics, carousels and campaign visuals',
          'Memes and cultural posts built for crypto and Web3 audiences',
          'Copywriting for posts, banners and announcements',
        ],
        examples: ['LAOS Network', 'Chaindustry', 'Cere'],
      },
      {
        name: 'UGC Creator',
        summary: 'First-person content that reads like a recommendation, not an advert.',
        services: [
          'Talking-head and product-walkthrough scripts',
          'Short-form vertical video for Reels, Shorts and TikTok',
          'Hook variants written against the same product angle',
          'Batch production, so a month of content ships in one sitting',
        ],
      },
      {
        name: 'AI Content Creator',
        summary: 'AI doing the volume, a human deciding what is allowed to ship.',
        services: [
          'Prompt workflows for concepting, variants and localisation',
          'AI-assisted image and video production at campaign scale',
          'An editing and brand-voice pass over everything before it goes out',
          'Documented workflows the team can run without me',
        ],
      },
    ],
  },
  {
    id: 'creative-editing',
    title: 'Creative Editing',
    statement: 'The cut is where retention gets won or lost.',
    roles: [
      {
        name: 'Content Editor',
        summary: 'The pass that turns a working draft into something worth publishing.',
        services: [
          'Structure, pacing and hook rewrites',
          'Proofing and voice consistency across every channel',
          'Format design: which series repeat, and why',
          'One asset repurposed across five formats',
        ],
        examples: ['LAOS Network'],
      },
      {
        name: 'Video Editor',
        summary: 'Cuts built for a sound-off feed and a two-second decision.',
        services: [
          'Short-form edits for Reels, Shorts and TikTok',
          'Subtitles, motion graphics and sound design',
          'Animated GIFs and loops made to be forwarded in a chat',
          'AMAs and long interviews cut into standalone moments',
        ],
        examples: ['LAOS Network'],
      },
    ],
  },
  {
    id: 'community-comms',
    title: 'Community & Communications',
    statement: 'A community is a programme, not a group chat.',
    roles: [
      {
        name: 'Community Manager',
        summary: 'Runs the space daily: architecture, onboarding, moderation and rhythm.',
        services: [
          'Discord, Telegram, X, Facebook and LinkedIn operations',
          'Server architecture, roles and onboarding journeys',
          'Moderation, escalation and conflict resolution',
          'Events, AMAs, polls and a daily programming cadence',
        ],
        examples: ['LAOS Network', 'StaFi Protocol', 'Dinari', 'Dexari'],
      },
      {
        name: 'Public Relations Officer',
        summary: 'The words a project says in public, and who it says them to.',
        services: [
          'Announcements, statements and press-style updates',
          'Partner, influencer and media outreach',
          'Message briefs and supporting material for each moment',
          'Sentiment monitoring, and answering before it spreads',
        ],
        examples: ['Chaindustry'],
      },
    ],
  },
  {
    id: 'growth-strategy',
    title: 'Growth & Marketing Strategy',
    statement: 'Acquire, activate, retain, repeat — in that order.',
    roles: [
      {
        name: 'Growth Strategist',
        summary: 'Finds the loop that compounds, then builds the machine around it.',
        services: [
          'Audience, channel and funnel audit before any spend',
          'Referral, ambassador and incentive programme design',
          'Partnerships and cross-community distribution',
          'Ambassador recruitment, tasking and performance rewards',
          'Weekly reporting against one north-star metric',
        ],
        examples: ['LASkill', 'Chaindustry', 'LAOS Network'],
      },
    ],
  },
];

/** Flat view of the same data, for counts and the section intro. */
export const serviceRoles = serviceGroups.flatMap((group) => group.roles);
