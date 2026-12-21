/**
 * Work section — 7 project cards, copy transcribed verbatim from the
 * pre-migration `#work` block. `logoFit` replaces the seven per-brand CSS
 * classes: `contain` sits on a white tile with 6px padding (the logo has
 * transparent margins), `cover` fills the rounded tile edge to edge.
 */
export const workSection = {
  titleLead: 'Communities I\'ve',
  titleAccent: 'grown',
  titleTail: '.',
  sub: 'Real projects. Real results. Each community is unique, so is my approach.',
};

export const projects = [
  {
    name: 'LASkill',
    logo: '/brand/laskill.png',
    logoAlt: 'LASkill logo',
    logoFit: 'contain',
    role: 'Community Manager',
    desc: 'Managed and engaged the LASkill online community with structured discussions, moderation workflows, and weekly engagement campaigns.',
    results: [
      { num: '10k', label: 'Members' },
      { num: '90%', label: 'Growth' },
      { num: '85%', label: 'Engagement Rate' },
    ],
    period: '2025-2026',
    platforms: 'Facebook • Instagram',
  },
  {
    name: 'Chaindustry',
    logo: '/brand/chaindustry.ico',
    logoAlt: 'Chaindustry logo',
    logoFit: 'cover',
    role: 'Community & Social Manager',
    desc: 'Managed a fast growing tech community, by creating engaging contents, posts, memes and organised community challenge that drove user engagement.',
    results: [
      { num: '17K', label: 'Members' },
      { num: '90%', label: 'Growth' },
      { num: '92%', label: 'Engagement Rate' },
    ],
    period: '2024 – 2026',
    platforms: 'Telegram • Facebook',
  },
  {
    name: 'LAOS Network Community',
    logo: '/brand/laos-logo.jpeg',
    logoAlt: 'LAOS logo',
    logoFit: 'contain',
    role: 'Community Moderator',
    desc: 'Contributed actively in the community by creating valuable memes and content aligned with the project’s vision, goals, and insights. I also coordinated the Zealy campaigns and answered to users needs. My presence in the community helped boost engagement by introducing games and polls, making the community more active, interactive, and lively.',
    results: [
      { num: '30K', label: 'Members' },
      { num: '90%', label: 'Growth' },
      { num: '90%', label: 'Engagement Rate' },
    ],
    period: '2024 – 2026',
    platforms: 'Discord • Telegram',
  },
  {
    name: 'Dinari',
    logo: '/brand/dinari.png',
    logoAlt: 'Dinari logo',
    logoFit: 'cover',
    role: 'OG Role',
    desc: 'Earned the OG role through consistent engagement in the Dinari Discord community. Actively participated in discussions, interacted with members, shared project-related information, welcomed new members, and contributed to keeping the community active and engaging.',
    results: [
      { num: '2K', label: 'Members' },
      { num: '500', label: 'Onboards' },
      { num: '85%', label: 'Engagement Rate' },
    ],
    period: '2024 – 2025',
    platforms: 'Discord',
  },
  {
    name: 'StaFi Protocol',
    logo: '/brand/stafi.png',
    logoAlt: 'StaFi Protocol logo',
    logoFit: 'cover',
    role: 'Community Manager',
    desc: 'Managed community activities and engagement for StaFi Protocol by facilitating discussions, sharing project updates, interacting with members, and encouraging participation. Helped maintain an active, welcoming, and engaging community while strengthening member participation.',
    results: [
      { num: '5K', label: 'Followers' },
      { num: '80%', label: 'Growth' },
      { num: '85%', label: 'Engagement Rate' },
    ],
    period: '2024 – 2025',
    platforms: 'Discord • Telegram',
  },
  {
    name: 'Dexari',
    logo: '/brand/dexari.jpg',
    logoAlt: 'Dexari logo',
    logoFit: 'cover',
    role: 'OG Role',
    desc: 'Onboarded as an OG member of the Dexari community, where I actively participated in discussions, engaged with community members, and helped keep conversations active. I was also an early tester of the Dexari trading app, using its features and providing feedback by identifying issues, areas for improvement, and aspects of the user experience that needed attention. I also participated in one of Dexari’s community competitions, contributing to the project beyond regular community engagement.',
    results: [
      { num: '600K', label: 'Trades' },
      { num: '20K', label: 'Onboards' },
      { num: 'OG', label: 'Role Earned' },
    ],
    period: '2024 – 2025',
    platforms: 'Discord • Telegram',
  },
  {
    name: 'Syntetika',
    logo: '/brand/syntetika.png',
    logoAlt: 'Syntetika logo',
    logoFit: 'cover',
    role: 'OG Role',
    desc: 'Joined Syntetika as an OG member during its early launch phase. I actively engaged with the community, participated in discussions, shared project updates, and interacted with other members to help maintain an active and welcoming community. I also stayed involved in early project activities and helped create awareness around Syntetika and its vision of bringing regulated investment strategies on-chain.',
    results: [
      { num: 'OG', label: 'Role Earned' },
      { num: 'Day-1', label: 'Launch Member' },
      { num: 'Active', label: 'Contributor' },
    ],
    period: '2024 – 2025',
    platforms: 'Discord',
  },
];

/** Every card carries the same pill today; kept as data so a live project can opt out. */
export const workStatus = { label: 'Completed', tone: 'past' };
