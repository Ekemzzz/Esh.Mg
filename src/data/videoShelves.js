/**
 * The four video shelves.
 *
 * Hand-authored, unlike `galleries.js`, which `scripts/optimize-images.mjs` rewrites from
 * `scripts/gallery-source.json` at every predev/prebuild. Putting these in the generated
 * manifest would have lost them at the next image run, and they have nothing to gain from
 * it: none of these clips is a file in `media-originals/`. Every one is a post that already
 * lives on Facebook, TikTok or Instagram, so a tile links out to that post instead of
 * embedding a player — no third-party embed script, nothing to break when the platform
 * changes its framing rules, and no poster frames to export.
 *
 * `platform` is the glyph `ui/BrandIcon` resolves and the word the tile prints, so it has to
 * stay one of `facebook` / `tiktok` / `instagram`.
 *
 * The lines under each name state only what the links below them show, because a shelf that
 * claimed a result the record does not carry would fail the provenance rule the rest of the
 * data is held to.
 */
export const videoShelves = [
  {
    id: 'ai-videos',
    name: 'AI-Generated Videos',
    line: 'Five clips posted to Facebook.',
    items: [
      { platform: 'facebook', url: 'https://www.facebook.com/share/r/19cSN3rtES/?mibextid=wwXIfr' },
      { platform: 'facebook', url: 'https://www.facebook.com/share/r/1HD8e4nnm9/?mibextid=wwXIfr' },
      { platform: 'facebook', url: 'https://www.facebook.com/share/r/1F8nceh6io/?mibextid=wwXIfr' },
      { platform: 'facebook', url: 'https://www.facebook.com/share/r/1NdgmoR6xd/?mibextid=wwXIfr' },
      { platform: 'facebook', url: 'https://www.facebook.com/share/r/1CcDuwnh7M/?mibextid=wwXIfr' },
    ],
  },
  {
    id: 'ugc-videos',
    name: 'UGC Videos',
    line: 'Five clips posted to Facebook.',
    items: [
      { platform: 'facebook', url: 'https://www.facebook.com/share/r/19C5xorfoZ/?mibextid=wwXIfr' },
      { platform: 'facebook', url: 'https://www.facebook.com/share/r/1dtuoPJ5dV/?mibextid=wwXIfr' },
      { platform: 'facebook', url: 'https://www.facebook.com/share/r/1A75BpVv1C/?mibextid=wwXIfr' },
      { platform: 'facebook', url: 'https://www.facebook.com/share/r/1DMCore8pM/?mibextid=wwXIfr' },
      { platform: 'facebook', url: 'https://www.facebook.com/share/r/1DrFr2NGEm/?mibextid=wwXIfr' },
    ],
  },
  {
    id: 'content-videos',
    name: 'Content Videos',
    line: 'Three posts — Facebook, TikTok, Instagram.',
    items: [
      { platform: 'facebook', url: 'https://www.facebook.com/share/v/1CxwGtV1B9/?mibextid=wwXIfr' },
      { platform: 'tiktok', url: 'https://vm.tiktok.com/YN7xNxjWP/' },
      { platform: 'instagram', url: 'https://www.instagram.com/reel/DaTWXfAKROQ/?fqnt=MWZxaXVrMzFtZjFtZg==' },
    ],
  },
  {
    id: 'tech-videos',
    name: 'Tech Educational Content',
    line: 'Four explainers posted to TikTok.',
    items: [
      { platform: 'tiktok', url: 'https://vm.tiktok.com/YN7xNxjDM/' },
      { platform: 'tiktok', url: 'https://vm.tiktok.com/YN7xL2xUW/' },
      { platform: 'tiktok', url: 'https://vm.tiktok.com/YN7x2B9Me/' },
      { platform: 'tiktok', url: 'https://vm.tiktok.com/YN7MgNkDW/' },
    ],
  },
];

/** Spelled, sentence-case, for the tile's own line and its accessible name. */
export const platformNames = {
  facebook: 'Facebook',
  tiktok: 'TikTok',
  instagram: 'Instagram',
};

/** Flat, for the suite: the shelves are the only place these links exist. */
export const videoLinks = videoShelves.flatMap((shelf) =>
  shelf.items.map((item) => ({ ...item, shelf: shelf.id })),
);

/** Read off the shelves rather than written out, so the lead-in cannot go stale when a clip
 *  or a whole category is added. */
export const videoPlatforms = [...new Set(videoLinks.map((item) => platformNames[item.platform]))];

export const videoIntro = {
  label: 'Video',
  line: `${videoLinks.length} clips in ${videoShelves.length} categories, posted on ${videoPlatforms.slice(0, -1).join(', ')} and ${videoPlatforms.at(-1)}.`,
};
