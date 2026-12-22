#!/usr/bin/env node
/*
 * Media pipeline for the Esh.Mg portfolio.
 *
 * 1. Reads scripts/gallery-source.json — the frozen image order, alt text and
 *    captions taken off the pre-migration page (see --from-legacy below).
 * 2. Downscales the 105 gallery masters (mostly 1600x1600 PNGs, up to 5 MB each)
 *    into 320px thumbs + 1200px lightbox views as WebP.
 * 3. Writes src/data/galleries.js — the single source of truth the React
 *    galleries and lightbox render from, including intrinsic dimensions so the
 *    <img>s never cause layout shift.
 *
 * Originals stay untouched in media-originals/ and are never deployed.
 */
import { copyFile, mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SRC = path.join(ROOT, 'media-originals');
const OUT = path.join(ROOT, 'public', 'media');
const MANIFEST = path.join(ROOT, 'src', 'data', 'galleries.js');

/* Content authority: a committed snapshot of the pre-migration markup, so the build
   never needs the archived page itself. */
const SOURCE_JSON = path.join(ROOT, 'scripts', 'gallery-source.json');
const LEGACY_HTML = path.join(ROOT, 'legacy', 'index.html');

const GALLERIES = [
  {
    id: 'laos-designs',
    modalId: 'laosModal',
    boxId: 'laosBox',
    dir: 'laos-designs',
    expect: 54,
    heading: 'All LAOS designs',
    trigger: 'View all LAOS designs',
    hint: 'Open the full gallery · click any design to enlarge',
    closeLabel: 'Close gallery',
  },
  {
    id: 'laos-memes',
    modalId: 'memesModal',
    boxId: 'memesBox',
    dir: 'laos-memes',
    expect: 46,
    heading: 'All LAOS memes',
    trigger: 'View all LAOS memes',
    hint: 'Open the meme gallery · click any meme to enlarge',
    closeLabel: 'Close meme gallery',
  },
  {
    id: 'other-designs',
    modalId: 'otherModal',
    boxId: 'otherBox',
    dir: 'other-designs',
    expect: 5,
    heading: 'Other project designs',
    trigger: 'Other project designs',
    hint: 'Cere, Colossus, DigiShares & Junction · click to enlarge',
    closeLabel: 'Close other designs gallery',
  },
];

const THUMB = { size: 320, quality: 72 };
/* q74 rather than q78: the 105 lightbox masters are the bulk of the payload and
   the plan's budget for served media is under 10 MB total. */
const FULL = { size: 1200, quality: 74 };

const slugify = (file) =>
  path
    .basename(file, path.extname(file))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** "./LAOS%20Designs/LAOS%20Design%20(2).jpg" -> { folder, file } */
function parseSrc(raw) {
  const clean = decodeURIComponent(raw.replace(/^\.?\//, '')).replace(/\\/g, '/');
  const slash = clean.indexOf('/');
  return { folder: clean.slice(0, slash).trim(), file: clean.slice(slash + 1) };
}

/* Legacy folder names ("LAOS Designs") map onto media-originals/ folders. */
const sourceKey = (raw) => {
  const { folder, file } = parseSrc(raw);
  return `${slugify(folder)}/${file}`;
};

/** Deterministic unique output basename per source file within one gallery. */
function buildSlugs(files) {
  const counts = new Map();
  for (const f of files) counts.set(slugify(f), (counts.get(slugify(f)) || 0) + 1);
  const used = new Set();
  return files.map((f) => {
    let base = slugify(f);
    // "LAOS Design.jpg" and "LAOS Design.png" share a stem — keep both.
    if (counts.get(base) > 1) base = `${base}-${path.extname(f).slice(1).toLowerCase()}`;
    let slug = base;
    for (let n = 2; used.has(slug); n += 1) slug = `${base}-${n}`;
    used.add(slug);
    return slug;
  });
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`${name}="([^"]*)"`, 'i'));
  return m ? m[1] : '';
}

/*
 * alt text and figcaptions are prose, so any character reference the legacy page
 * used has to be resolved before React renders it — JSX would print "&ndash;"
 * literally. Only the entities actually present plus generic numeric refs.
 */
const NAMED = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
  ndash: '\u2013',
  mdash: '\u2014',
  hellip: '\u2026',
  middot: '\u00b7',
  bull: '\u2022',
  copy: '\u00a9',
  reg: '\u00ae',
  trade: '\u2122',
  deg: '\u00b0',
  lsquo: '\u2018',
  rsquo: '\u2019',
  ldquo: '\u201c',
  rdquo: '\u201d',
  laquo: '\u00ab',
  raquo: '\u00bb',
  times: '\u00d7',
  star: '\u2605',
};

function decodeEntities(value) {
  return String(value).replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (whole, ref) => {
    if (ref[0] === '#') {
      const code = /^#x/i.test(ref)
        ? Number.parseInt(ref.slice(2), 16)
        : Number.parseInt(ref.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : whole;
    }
    const named = NAMED[ref.toLowerCase()];
    return named === undefined ? whole : named;
  });
}

/** attr() for anything user-visible. */
const textAttr = (tag, name) => decodeEntities(attr(tag, name));

/** <img class="laos-thumb"> lists, keyed by modal id, in DOM order. */
function readGalleryTemplates(html) {
  const out = {};
  for (const block of html.split('<div class="laos-modal"').slice(1)) {
    const modalId = attr(block.slice(0, block.indexOf('>')), 'id');
    const tpl = block.match(/<template class="gallery-template">([\s\S]*?)<\/template>/);
    if (modalId && tpl) out[modalId] = [...tpl[1].matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  }
  return out;
}

/** The six captioned cards above the "view all" strip. */
function readContentCards(html) {
  const grid = html.match(/<div class="content-grid">([\s\S]*?)<div class="laos-strip[^"]*">/);
  if (!grid) throw new Error('content-grid not found in legacy markup');
  return [...grid[1].matchAll(/<figure\b[\s\S]*?<\/figure>/g)].map((m) => {
    const img = (m[0].match(/<img\b[^>]*>/) || [''])[0];
    const cap = decodeEntities((m[0].match(/<figcaption>([\s\S]*?)<\/figcaption>/) || [, ''])[1]);
    const tag = (cap.match(/<span class="content-tag">([\s\S]*?)<\/span>/) || [, ''])[1];
    return {
      src: attr(img, 'src'),
      alt: textAttr(img, 'alt'),
      tag: tag.trim(),
      caption: cap.replace(/<span class="content-tag">[\s\S]*?<\/span>/, '').trim(),
    };
  });
}

/** Four stacked preview thumbnails per "view all" trigger box. */
function readPreviews(html, boxId) {
  const box = html.match(new RegExp(`id="${boxId}"([\\s\\S]*?)</button>`));
  if (!box) throw new Error(`${boxId} not found in legacy markup`);
  return [...box[1].matchAll(/<img\b[^>]*>/g)]
    .map((m) => attr(m[0], 'src'))
    .filter(Boolean)
    .map(sourceKey);
}

/** The whole content list, distilled from the legacy markup. */
function sourceSnapshot(html) {
  const templates = readGalleryTemplates(html);
  const galleries = {};
  for (const cfg of GALLERIES) {
    const imgs = templates[cfg.modalId];
    if (!imgs) throw new Error(`no gallery template found for ${cfg.modalId}`);
    galleries[cfg.modalId] = imgs.map((tag) => ({
      file: parseSrc(attr(tag, 'src')).file,
      alt: textAttr(tag, 'alt'),
    }));
  }
  const previews = {};
  for (const cfg of GALLERIES) previews[cfg.boxId] = readPreviews(html, cfg.boxId);
  return { galleries, previews, contentCards: readContentCards(html) };
}

/*
 * Archive helper: `node scripts/optimize-images.mjs --from-legacy` re-parses the
 * pre-migration page (restore it from git history first) and rewrites
 * gallery-source.json. Day-to-day runs read the JSON alone, so the build has no
 * dependency on the old files.
 */
async function writeSnapshot() {
  const html = await readFile(LEGACY_HTML, 'utf8');
  const snapshot = sourceSnapshot(html);
  await writeFile(SOURCE_JSON, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
  const total = Object.values(snapshot.galleries).reduce((n, list) => n + list.length, 0);
  console.log(`  wrote ${path.relative(ROOT, SOURCE_JSON)} — ${total} gallery images, ${snapshot.contentCards.length} content cards`);
}

async function emit(srcFile, slug, galleryId, isGif) {
  const thumbDir = path.join(OUT, galleryId);
  const fullDir = path.join(thumbDir, 'full');
  await mkdir(fullDir, { recursive: true });

  const meta = await sharp(srcFile, { page: 0 }).metadata();
  const naturalWidth = meta.width;
  const naturalHeight = meta.height;

  const thumbPath = path.join(thumbDir, `${slug}.webp`);
  await sharp(srcFile, isGif ? { page: 0 } : {})
    .resize(THUMB.size, THUMB.size, { fit: 'cover', position: 'centre' })
    .webp({ quality: THUMB.quality })
    .toFile(thumbPath);

  /* Animated GIFs pass through untouched so the loop survives in the lightbox. */
  const fullExt = isGif ? 'gif' : 'webp';
  const fullPath = path.join(fullDir, `${slug}.${fullExt}`);
  let fullWidth = naturalWidth;
  let fullHeight = naturalHeight;
  if (isGif) {
    await copyFile(srcFile, fullPath);
  } else {
    const info = await sharp(srcFile)
      .resize(FULL.size, FULL.size, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: FULL.quality })
      .toFile(fullPath);
    ({ width: fullWidth, height: fullHeight } = info);
  }

  const rel = (p) => `/${path.relative(path.join(ROOT, 'public'), p).replace(/\\/g, '/')}`;
  return {
    slug,
    src: rel(thumbPath),
    full: rel(fullPath),
    width: THUMB.size,
    height: THUMB.size,
    fullWidth,
    fullHeight,
    naturalWidth,
    naturalHeight,
    animated: isGif,
  };
}

async function dirBytes(dir) {
  let total = 0;
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    total += e.isDirectory() ? await dirBytes(full) : (await stat(full)).size;
  }
  return total;
}

const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;

function moduleSource(galleries, cards, profile) {
  return [
    '/* GENERATED by scripts/optimize-images.mjs — do not edit by hand.',
    " * Content authority: scripts/gallery-source.json. Re-run `npm run images:build` after",
    " * adding or renaming a file in media-originals/.",
    ' */',
    `export const galleries = ${JSON.stringify(galleries, null, 2)};`,
    '',
    `export const contentCards = ${JSON.stringify(cards, null, 2)};`,
    '',
    `export const profile = ${JSON.stringify(profile, null, 2)};`,
    '',
    '/* The lightbox steps through one flat list in legacy DOM order: the six',
    '   captioned content cards first, then every gallery in turn. */',
    'export const lightboxItems = [',
    '  ...contentCards,',
    '  ...galleries.flatMap((g) => g.items),',
    '];',
    '',
  ].join('\n');
}

async function main() {
  if (process.argv.includes('--from-legacy')) {
    await writeSnapshot();
    return;
  }

  const source = JSON.parse(await readFile(SOURCE_JSON, 'utf8'));
  const contentCards = source.contentCards;
  const bySource = new Map();
  const galleries = [];

  for (const cfg of GALLERIES) {
    const imgs = source.galleries[cfg.modalId];
    if (!imgs) throw new Error(`no source list for ${cfg.modalId} in ${path.relative(ROOT, SOURCE_JSON)}`);
    const files = imgs.map((entry) => entry.file);
    const slugs = buildSlugs(files);
    const items = [];
    for (let i = 0; i < imgs.length; i += 1) {
      const isGif = /\.gif$/i.test(files[i]);
      const emitted = await emit(path.join(SRC, cfg.dir, files[i]), slugs[i], cfg.id, isGif);
      const item = { ...emitted, alt: imgs[i].alt };
      items.push(item);
      bySource.set(`${cfg.dir}/${files[i]}`, item);
    }

    galleries.push({
      id: cfg.id,
      count: items.length,
      heading: cfg.heading,
      trigger: cfg.trigger,
      hint: cfg.hint,
      closeLabel: cfg.closeLabel,
      previews: (source.previews[cfg.boxId] ?? [])
        .map((key) => bySource.get(key)?.src)
        .filter(Boolean),
      items,
    });
    console.log(`  ${cfg.id.padEnd(14)} ${String(items.length).padStart(3)} items`);
    if (items.length !== cfg.expect) {
      throw new Error(`${cfg.id} produced ${items.length} items, expected ${cfg.expect}`);
    }
  }

  /* Content cards reuse the gallery derivatives instead of a second encode. */
  const cards = contentCards.map((c) => {
    const hit = bySource.get(sourceKey(c.src));
    if (!hit) throw new Error(`content card image has no gallery match: ${c.src}`);
    return { ...hit, alt: c.alt || hit.alt, tag: c.tag, caption: c.caption };
  });
  if (cards.length !== 6) throw new Error(`expected 6 content cards, got ${cards.length}`);

  /* Global lightbox position, matching the legacy getZoomables() document
     order: the six content cards first, then every gallery in turn. */
  let zoom = 0;
  for (const c of cards) c.zoomIndex = zoom++;
  for (const g of galleries) for (const item of g.items) item.zoomIndex = zoom++;

  /* The hero is a full-bleed photograph rather than a small card, so it is the one
     image served at the master's own resolution: the portrait is 1023px wide and
     cannot be resampled upwards, so the encode spends quality instead of linear
     size (q80, 76 kB) and a 1440px viewport upscales it about 1.4x — which the
     grain, the grade and the scrim hide as surely as they hide a soft face. The
     cap stays at 1500px so a larger master is downsampled the moment one lands. */
  const profileSrc = path.join(SRC, 'profile', 'profile-photo.jpg');
  await mkdir(path.join(OUT, 'profile'), { recursive: true });
  const profileMaster = await sharp(profileSrc).metadata();
  const profileOut = await sharp(profileSrc)
    .resize({ width: 1500, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(OUT, 'profile', 'profile-photo.webp'));
  await copyFile(profileSrc, path.join(OUT, 'profile', 'profile-photo.jpg'));
  console.log(`  profile        ${profileOut.width}x${profileOut.height} webp`);

  await mkdir(path.dirname(MANIFEST), { recursive: true });
  await writeFile(
    MANIFEST,
    moduleSource(
      galleries,
      cards,
      {
        webp: '/media/profile/profile-photo.webp',
        jpg: '/media/profile/profile-photo.jpg',
        width: profileOut.width,
        height: profileOut.height,
        naturalWidth: profileMaster.width,
        naturalHeight: profileMaster.height,
        alt: 'Eshiet Ekemini',
      },
    ),
    'utf8',
  );

  const lightboxCount = cards.length + galleries.reduce((n, g) => n + g.count, 0);
  console.log('');
  console.log(`  manifest       ${path.relative(ROOT, MANIFEST)}`);
  console.log(`  lightbox items ${lightboxCount}`);
  console.log(`  served media   ${mb(await dirBytes(OUT))}   (masters ${mb(await dirBytes(SRC))} stay local)`);
  console.log('  ✓ 54 / 46 / 5 gallery items + 6 content cards match the source list');
}

main().catch((err) => {
  console.error('\n✗ image pipeline failed:', err.message);
  process.exit(1);
});
