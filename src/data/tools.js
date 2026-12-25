/**
 * Tools & platforms.
 *
 * The page carries one tier: the platforms worked in, as tiles. Each tile is named on the
 * CV's `Platforms:` line, in a project record, or in the platform list and service copy the
 * About and Services sections carry. TikTok took GitHub's tile and the CV row was rewritten to match,
 * so LinkedIn is the only tile the `Platforms:` line does not name (two project records do), and
 * GitHub reaches the page through the footer link alone — the downloadable document still prints it.
 *
 * The second tier — what the work is made with — is unmounted. `toolGroups` is no longer
 * rendered anywhere; it stays as the account of which of those claims the site could
 * evidence, so the list can be restored or audited rather than re-invented. Each row
 * carries an `evidence` key stating where its claim came from:
 *
 *   cv      it is printed in public/cv/eshiet-ekemini-cv.pdf
 *   record  a project record or case file on this site names it
 *   repo    a file in this repository is the proof (vercel.json, .vscode/)
 *   stated  named when this section was commissioned, documented nowhere
 *
 * The `stated` rows are the only ones with no artefact behind them. Deleting a row is a
 * single line here; only `smoke.mjs` reads the set, to keep the legend and the rows on the
 * same tiers.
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
 * What each evidence mark asserts. Only the tiers a ledger row actually uses are listed —
 * `smoke.mjs` holds the legend and the rows to the same set, so a tier can never be defined
 * without something claiming it.
 */
export const evidenceLegend = [
  { id: 'record', name: 'In the record', line: 'Named by a project record or a case file on this page.' },
  { id: 'repo', name: 'In the repository', line: 'A file in this site’s own source is the proof.' },
  { id: 'stated', name: 'Stated only', line: 'Named for this section, not yet evidenced anywhere on the page.' },
];

/** The instrument ledger, unmounted from the page. Group order follows the work: make it,
 *  run it, measure it, ship it. */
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
  /* The only one of the three the page prints. The tiles' backing is stated in this file's
     header, for whoever edits them, rather than claimed to a visitor. */
  platformsLead: 'The social media platforms I use to manage online communities, create and distribute content, engage audiences, monitor performance, and implement digital growth strategies.',
  /* Unmounted with the ledger, so bringing that tier back is a rendering job, not a writing
     one. Nothing reads these two; `smoke.mjs` pins that neither reaches the page. */
  instrumentsLead: 'What the work is actually made with.',
  evidenceLead: 'How each line is accounted for:',
};
