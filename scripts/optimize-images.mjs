#!/usr/bin/env node
/*
 * Media pipeline for the Esh.Mg portfolio.
 *
 * 1. Reads the legacy markup so image order, alt text and captions survive the
 *    migration (it is the only remaining copy of that data).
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

/* Until legacy/ is deleted in phase 7 it remains the content authority. */
const LEGACY_HTML = path.join(ROOT, 'legacy', 'index.html');

const GALLERIES = [
  { id: 'laos-designs', modalId: 'laosModal', boxId: 'laosBox', dir: 'laos-designs', expect: 54 },
  { id: 'laos-memes', modalId: 'memesModal', boxId: 'memesBox', dir: 'laos-memes', expect: 46 },
  { id: 'other-designs', modalId: 'otherModal', boxId: 'otherBox', dir: 'other-designs', expect: 5 },
];

const THUMB = { size: 320, quality: 72 };
const FULL = { size: 1200, quality: 78 };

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
    const cap = (m[0].match(/<figcaption>([\s\S]*?)<\/figcaption>/) || [, ''])[1];
    const tag = (cap.match(/<span class="content-tag">([\s\S]*?)<\/span>/) || [, ''])[1];
    return {
      src: attr(img, 'src'),
      alt: attr(img, 'alt'),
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
    " * Content authority: legacy/index.html. Re-run `npm run images:build` after",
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
  const html = await readFile(LEGACY_HTML, 'utf8');
  const templates = readGalleryTemplates(html);
  const contentCards = readContentCards(html);
  const bySource = new Map();
  const galleries = [];

  for (const cfg of GALLERIES) {
    const imgs = templates[cfg.modalId];
    if (!imgs) throw new Error(`no gallery template found for ${cfg.modalId}`);
    const files = imgs.map((tag) => parseSrc(attr(tag, 'src')).file);
    const slugs = buildSlugs(files);
    const items = [];
    for (let i = 0; i < imgs.length; i += 1) {
      const isGif = /\.gif$/i.test(files[i]);
      const emitted = await emit(path.join(SRC, cfg.dir, files[i]), slugs[i], cfg.id, isGif);
      const item = { ...emitted, alt: attr(imgs[i], 'alt') };
      items.push(item);
      bySource.set(`${cfg.dir}/${files[i]}`, item);
    }

    galleries.push({
      id: cfg.id,
      count: items.length,
      previews: readPreviews(html, cfg.boxId).map((key) => bySource.get(key)?.src).filter(Boolean),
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

  const profileSrc = path.join(SRC, 'profile', 'profile-photo.jpg');
  await mkdir(path.join(OUT, 'profile'), { recursive: true });
  const profileMaster = await sharp(profileSrc).metadata();
  const profileOut = await sharp(profileSrc)
    .resize(1024, 1400, { fit: 'inside', withoutEnlargement: true })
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
  console.log('  ✓ 54 / 46 / 5 gallery items + 6 content cards match the legacy markup');
}

main().catch((err) => {
  console.error('\n✗ image pipeline failed:', err.message);
  process.exit(1);
});
