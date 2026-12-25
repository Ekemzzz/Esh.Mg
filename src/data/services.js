/**
 * The Services index — 9 professional roles, grouped into four disciplines.
 *
 * Written as an index rather than a grid of capability cards: each discipline is a
 * numbered section whose rail is type only — numeral and title, nothing beside them —
 * and each role is a ruled row carrying a description, the services provided under it
 * and the projects where it has already been done. No plates: an image beside a
 * discipline title competes with the title.
 */

export const servicesSection = {
  titleLead: 'Services I',
  titleAccent: 'Offer',
  titleTail: '',
};

export const serviceGroups = [
  {
    id: 'social-brand',
    title: 'Social Media & Brand Management',
    roles: [
      {
        name: 'Social Media Management',
        summary: 'I manage the day-to-day operations of social media accounts, helping brands build a consistent online presence, connect with their audiences and achieve their marketing goals.',
        services: [
          'Develop channel-specific strategies and monthly content calendars aligned with brand objectives.',
          'Create, schedule and publish engaging content across X, Instagram, Facebook, LinkedIn and TikTok.',
          'Monitor and respond to comments, DMs, mentions and enquiries professionally, keeping conversations active and building meaningful relationships.',
          'Monitor engagement, reach and other key metrics, provide regular performance reports and recommend improvements to strengthen results.',
        ],
        examples: ['Chaindustry', 'LAskills', 'LAOS Network'],
      },
      {
        name: 'Social Media Campaign Manager',
        summary: 'I plan, develop, and manage social media campaigns from the initial brief to final evaluation, ensuring every campaign is aligned with clear objectives and measurable outcomes.',
        services: [
          'Developed campaign concepts, defining key messages, setting objectives, and building a structured campaign plan.',
          'Designing interactive quests, challenges, competitions, and Zealy-style task flows to encourage participation and engagement.',
          'Coordinating campaign content, creating rollout schedules, and developing amplification strategies to maximise reach and visibility.',
          'Managing campaign activities, monitoring performance, tracking engagement, and making adjustments where necessary.',
        ],
        examples: ['LAOS Network', 'Cere', 'Dexari', 'LAskills'],
      },
      {
        name: 'Brand Manager',
        summary: 'I develop and maintain a consistent brand identity across all platforms and touchpoints, ensuring that every communication reflects the brand’s voice, values and positioning.',
        services: [
          'Develop brand voice, tone and messaging guidelines that communicate the brand’s identity consistently.',
          'Create compelling brand narratives, positioning statements and messaging for product launches and campaigns.',
          'Monitor brand perception, manage public interactions and support effective communication during reputational challenges.',
        ],
        examples: ['StaFi Protocol', 'LAOS Network', 'Chaindustry'],
      },
    ],
  },
  {
    id: 'content-production',
    title: 'Content Creation & Production',
    roles: [
      {
        name: 'Content Creation',
        summary: 'I create engaging, informative and original content that communicates a product’s value, captures attention and encourages audience interaction.',
        services: [
          'Explainers, informative threads, product breakdowns and long-form posts that make complex ideas easier to understand.',
          'Infographics, carousels, graphics and campaign visuals that communicate the project’s messages effectively.',
          'Memes, relatable posts and culturally relevant content tailored to crypto and Web3 audiences.',
          'Compelling copy for social media posts, banners, product announcements, campaigns and promotional materials.',
        ],
        examples: ['LAOS Network', 'Chaindustry', 'Cere', 'StaFi Protocol', 'Dexari', 'Junction'],
      },
      {
        name: 'UGC Creator',
        summary: 'I create and edit authentic, relatable content that showcases products and services, builds trust, and drives audience engagement without feeling like a traditional advert.',
        services: [
          'Creating engaging videos that introduce, showcase, and highlight products or services for brands.',
          'Creating and editing engaging videos for brands and my personal platforms, tailored for TikTok, Instagram Reels, and YouTube Shorts.',
          'Turning ideas, products, and everyday experiences into relatable content that captures attention and connects with audiences.',
          'Editing videos with engaging visuals, captions, transitions, and sound to make the content more appealing and effective.',
        ],
        examples: ['LAskills', 'Chaindustry', 'Myself'],
      },
      {
        name: 'AI Content Creation',
        summary: 'I use AI tools to streamline content production, explore creative concepts and produce high-quality visual content at scale, while maintaining human oversight to ensure everything aligns with the brand’s identity and standards.',
        services: [
          'Develop prompt workflows for brainstorming, concept development, content variations and localisation.',
          'Create realistic AI-generated visuals and videos for campaigns, social media, brand storytelling and personal growth',
          'Build clear, repeatable AI content workflows that teams can understand, manage and use independently.',
        ],
      },
    ],
  },
  {
    id: 'community-comms',
    title: 'Community & Communications',
    roles: [
      {
        name: 'Community Management',
        summary: 'Building and managing active, well-structured communities through effective engagement, clear communication and consistent day-to-day operations.',
        services: [
          'Managing communities across different social media platforms like Discord, Telegram, X, Facebook and LinkedIn.',
          'Setting up server structures, roles, channels, permissions and seamless member onboarding journeys.',
          'Maintaining a safe and welcoming environment through active moderation, rule enforcement, issue escalation and conflict resolution.',
          'Planning and hosting events, AMAs, polls, discussions and daily engagement activities to keep members active and connected.',
          'Welcoming new members, responding to enquiries, gathering feedback and building meaningful relationships within the community.',
        ],
        examples: ['LAOS Network', 'StaFi Protocol', 'Dinari', 'Dexari', 'LAskills', 'Chaindustry'],
      },
      {
        name: 'Public Relations & Communications',
        summary: 'I manage how projects communicate with their audiences, partners and the wider public. From crafting announcements to managing public perception, I help ensure every message is clear, consistent and aligned with the project’s voice.',
        services: [
          'Create announcements, official statements and press-style updates for important project developments.',
          'Coordinate outreach and communications with partners, influencers, media outlets and other key stakeholders.',
        ],
        examples: ['Chaindustry', 'Dexari', 'StaFi Protocol'],
      },
    ],
  },
  {
    id: 'growth-strategy',
    title: 'Growth & Marketing Strategy',
    roles: [
      {
        name: 'Growth Strategy',
        summary: 'I identify growth opportunities, build scalable acquisition systems and create strategies that turn audience engagement into measurable results.',
        services: [
          'Assess audiences, channels and conversion funnels to identify opportunities before investing in campaigns.',
          'Design incentive-driven programmes that encourage referrals, participation and organic growth.',
          'Build partnerships and leverage cross-community distribution to expand brand reach.',
          'Recruit, onboard and coordinate ambassadors, with clear tasks, performance tracking and rewards.',
          'Monitor key metrics, report weekly progress and optimise strategies around a clearly defined North Star Metric.',
        ],
        examples: ['LAskills', 'Chaindustry', 'LAOS Network', 'Dexari'],
      },
    ],
  },
];

/** Flat view of the same data, for counts and the section intro. */
export const serviceRoles = serviceGroups.flatMap((group) => group.roles);
