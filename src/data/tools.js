/**
 * Tools & platforms.
 *
 * Two tiers, because the two questions a visitor asks are different. First: which
 * platforms do you actually work in — answered by the tiles, each of which is named on
 * the CV's `Platforms:` line, in a project record, or in the platform list and service
 * copy the About and Services sections carry. TikTok is the tile with no CV or record
 * mention (the About bars and two service lines name it); GitHub is the platform the CV's
 * own line names that is no longer a tile here, only a footer link. Second: what do you
 * make things *with* — answered by the ledger below.
 *
 * Each ledger row carries an `evidence` key stating where the claim comes from:
 *
 *   cv      it is printed in public/cv/eshiet-ekemini-cv.pdf
 *   record  a project record or case file on this site names it
 *   repo    a file in this repository is the proof (vercel.json, .vscode/)
 *   stated  named when this section was commissioned, not yet documented anywhere
 *           on the page
 *
 * The `stated` rows are the only ones with no artefact behind them. Removing one is a
 * single-line deletion here and the ledger stays correct — nothing else reads it.
 */

/** The seven platforms. `brand` resolves to a glyph in ui/BrandIcon.jsx. */
export const tools = [
  { name: 'Discord', brand: 'discord' },
  { name: 'Telegram', brand: 'telegram' },
  { name: 'X', brand: 'x' },
  { name: 'Facebook', brand: 'facebook' },
  { name: 'Instagram', brand: 'instagram' },
  { name: 'LinkedIn', brand: 'linkedin' },
  { name: 'TikTok', brand: 'tiktok' },
];

/**
 * What each evidence mark asserts. Only the tiers a ledger row actually uses are
 * listed — `smoke.mjs` holds the legend and the rows to the same set, so a tier can
 * never be explained on the page without anything claiming it.
 */
export const evidenceLegend = [
  { id: 'record', name: 'In the record', line: 'Named by a project record or a case file on this page.' },
  { id: 'repo', name: 'In the repository', line: 'A file in this site’s own source is the proof.' },
  { id: 'stated', name: 'Stated only', line: 'Named for this section, not yet evidenced anywhere on the page.' },
];

/** The ledger. Group order follows the work: make it, run it, measure it, ship it. */
export const toolGroups = [
  {
    id: 'design',
    name: 'Design & video',
    line: 'What the plates in the archive were made with.',
    items: [
      {
        name: 'Canva',
        note: 'Explainers, infographics, roadmap and billboard artwork for LAOS and the other projects.',
        evidence: 'stated',
      },
      {
        name: 'Adobe Creative Cloud',
        note: 'Where a brief needed a layered file rather than a template.',
        evidence: 'stated',
      },
      {
        name: 'CapCut',
        note: 'Short-form cuts and the animated loop in the meme archive.',
        evidence: 'stated',
      },
    ],
  },
  {
    id: 'ai',
    name: 'AI tools',
    line: 'Drafting, variation and research. The published output is reviewed and mine.',
    items: [
      { name: 'ChatGPT', note: 'Copy drafts, poll and trivia wording, campaign briefs.', evidence: 'stated' },
      { name: 'Gemini', note: 'Research and second drafts against the first.', evidence: 'stated' },
      { name: 'OpenAI tooling', note: 'Generation behind the AI Content Creation work.', evidence: 'stated' },
    ],
  },
  {
    id: 'campaign',
    name: 'Campaign & community platforms',
    line: 'Where the campaigns ran, rather than what they were designed in.',
    items: [
      {
        name: 'Zealy',
        note: 'The LAOS quest campaign end to end — creative, task flow, follow-through.',
        evidence: 'record',
      },
      {
        name: 'Native server tooling',
        note: 'Polls, games, events and roles inside Discord and Telegram, rather than a third-party scheduler.',
        evidence: 'record',
      },
      {
        name: 'Page and channel management',
        note: 'Content scheduling and moderation across the Facebook and Instagram pages run for LAskills and Chaindustry.',
        evidence: 'record',
      },
    ],
  },
  {
    id: 'analytics',
    name: 'Analytics & reporting',
    line: 'The CV records the tracking; no third-party dashboard is claimed here.',
    items: [
      {
        name: 'Platform analytics',
        note: 'Participation and reach read out of each platform’s own insights and reported back to the project.',
        evidence: 'record',
      },
    ],
  },
  {
    id: 'build',
    name: 'Build & ship',
    line: 'This site, and the one before it.',
    items: [
      { name: 'VS Code', note: 'The editor — .vscode/ is committed in this repository.', evidence: 'repo' },
      { name: 'Vercel', note: 'Hosting — deploys from vercel.json in this repository.', evidence: 'repo' },
      { name: 'Framer Motion', note: 'The entrance and overlay motion on this page.', evidence: 'repo' },
    ],
  },
];

/** Every distinct tool name, for anything that has to check a claim against the list. */
export const toolNames = [...tools.map((tool) => tool.name), ...toolGroups.flatMap((group) => group.items.map((item) => item.name))];

export const toolsLedger = {
  /* The tiles' evidence rule — every platform named on the CV's `Platforms:` line or in a
     portfolio record — is stated in this file's header, for whoever edits it, not on the page. */
  platformsLead: 'The social media platforms I use to manage online communities, create and distribute content, engage audiences, monitor performance, and implement digital growth strategies.',
  instrumentsLead: 'What the work is actually made with.',
  evidenceLead: 'How each line is accounted for:',
};
