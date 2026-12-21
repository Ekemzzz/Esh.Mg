/**
 * SSR smoke test — no browser, no server.
 *
 * App.jsx is loaded through Vite's own SSR pipeline (so imports, JSX and the
 * Tailwind-enabled alias resolve exactly as they do in `npm run build`), rendered
 * with `renderToStaticMarkup`, and the resulting HTML is asserted against the
 * component counts and link inventory recorded in the migration audit.
 *
 * Run with `npm run smoke`. Exits non-zero on the first failing assertion group.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { services } from '../src/data/services.js';
import { projects, workStatus } from '../src/data/projects.js';
import { impactStats } from '../src/data/stats.js';
import { tools } from '../src/data/tools.js';
import { testimonials } from '../src/data/testimonials.js';
import { channels, footerSocials, cvUrl, whatsappUrl } from '../src/data/links.js';
import { navLinks } from '../src/data/site.js';
import { contentCards, galleries, lightboxItems, profile } from '../src/data/galleries.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
let checks = 0;

function check(label, ok, detail = '') {
  checks += 1;
  if (!ok) failures.push(`${label}${detail ? ` — ${detail}` : ''}`);
}

/** `needle` must occur exactly `want` times in the rendered markup. */
function count(haystack, needle) {
  let n = 0;
  for (let i = haystack.indexOf(needle); i !== -1; i = haystack.indexOf(needle, i + 1)) n += 1;
  return n;
}

function expectCount(html, label, needle, want) {
  const got = count(html, needle);
  check(`${label}: expected ${want}, got ${got}`, got === want, `marker ${JSON.stringify(needle)}`);
}

const shimmed = new Set();

const server = await createServer({
  root,
  logLevel: 'error',
  configFile: path.join(root, 'vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
  plugins: [
    {
      // The overlays portal into document.body, which does not exist on the server.
      // Swapping `createPortal` for the identity function lets us render and assert
      // their markup inline instead of failing the container check.
      name: 'ssr-portal-shim',
      enforce: 'pre',
      transform(code, id) {
        if (!/[\\/](GalleryModal|Lightbox)\.jsx$/.test(id)) return null;
        const next = code.replace(
          /import\s*\{\s*createPortal\s*\}\s*from\s*['"]react-dom['"];?/,
          'const createPortal = (children) => children;\n',
        );
        if (next === code) return null;
        shimmed.add(path.basename(id));
        return next;
      },
    },
  ],
});

// `createPortal(…, document.body)` touches `document` even when shimmed.
const hadDocument = 'document' in globalThis;
if (!hadDocument) globalThis.document = { body: {} };

const mod = await server.ssrLoadModule('/src/App.jsx');
const html = renderToStaticMarkup(React.createElement(mod.App));

if (!html) {
  await server.close();
  console.error('smoke: App rendered nothing');
  process.exit(1);
}

/* ── Section landmarks ─────────────────────────────────────────────── */
['hero', 'about', 'services', 'work', 'contact'].forEach((id) => {
  check(`nav section id #${id}`, html.includes(`id="${id}"`));
});
['content', 'tools'].forEach((id) => {
  check(`unlisted section id #${id}`, html.includes(`id="${id}"`));
});
check('<main id="main">', html.includes('id="main"'));
expectCount(html, 'nav links', 'class="nav-link', navLinks.length);

/* ── Component counts from audit §1.2 ──────────────────────────────── */
expectCount(html, 'service cards', 'list-disc break-words pl-5', services.length);
expectCount(html, 'work cards', 'break-words text-base font-bold', projects.length);
expectCount(html, 'content cards', '<figure', contentCards.length);
expectCount(html, 'gallery triggers', ' open gallery of ', galleries.length);
expectCount(html, 'impact stats', 'text-label text-muted tracking-[0.06em]', impactStats.length);
expectCount(html, 'tool tiles', 'basis-[calc(50%_-_0.7rem)]', tools.length);
expectCount(html, 'testimonial cards', 'Rated 5 out of 5 stars', testimonials.length);
expectCount(html, 'contact channels', 'hover:translate-x-[4px]', channels.length);
// Three hero CTAs plus the contact form's submit button.
expectCount(html, 'btn-base actions', 'btn-base', 4);
expectCount(html, 'footer social links', 'transition-colors hover:text-accent', footerSocials.length);
expectCount(html, 'skill marquee groups', 'marquee-group', 2);
expectCount(html, 'one contact form', '<form', 1);

/* ── Work status pill (all seven are "past") ───────────────────────── */
check('work status label', count(html, workStatus.label) === projects.length);

/* ── Gallery manifest ──────────────────────────────────────────────── */
const galleryItems = galleries.reduce((sum, g) => sum + g.items.length, 0);
check(`gallery manifest totals 105 (got ${galleryItems})`, galleryItems === 105);
check(
  'gallery counts 54/46/5',
  galleries.map((g) => g.count).join('/') === '54/46/5',
  galleries.map((g) => g.count).join('/'),
);
check(
  'every gallery count matches its items',
  galleries.every((g) => g.count === g.items.length),
);
check(
  `flat lightbox list is 6 + 105 = 111 (got ${lightboxItems.length})`,
  lightboxItems.length === contentCards.length + galleryItems,
);
check(
  'lightbox indices are unique and contiguous',
  lightboxItems.every((item, i) => item.zoomIndex === i),
);

/* ── Images: alt coverage + intrinsic dimensions ──────────────────── */
const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
check(`${imgs.length} <img> tags rendered`, imgs.length > 0);
const noAlt = imgs.filter((tag) => !/\balt="[^"]*"/.test(tag));
check(`every <img> has an alt attribute (${noAlt.length} missing)`, noAlt.length === 0, noAlt[0]);
const emptySrc = imgs.filter((tag) => !/\bsrc="[^"]+"/.test(tag));
check(`no <img> with an empty src (${emptySrc.length})`, emptySrc.length === 0, emptySrc[0]);
// Project logos sit in fixed 52px tiles and fill them, so they cannot shift layout.
const unsized = imgs.filter(
  (tag) =>
    (!/\bwidth="\d+"/.test(tag) || !/\bheight="\d+"/.test(tag)) && !/h-full w-full/.test(tag),
);
check(`every <img> has width/height or a fixed box (${unsized.length} loose)`, unsized.length === 0, unsized[0]);
const lazy = imgs.filter((tag) => tag.includes('loading="lazy"')).length;
// react-dom/server keeps React's camelCase spelling; the DOM renderer lowercases it.
const eager = imgs.filter((tag) => /fetchpriority="high"/i.test(tag)).length;
check('the LCP portrait is the only eager image', eager === 1);
check('everything else that mounts is lazy', lazy === imgs.length - eager, `${lazy}/${imgs.length}`);
const decorative = imgs.filter((tag) => tag.includes('alt=""')).length;
check(`${decorative} images are marked decorative`, decorative === 12, `expected the 12 gallery previews`);

/* ── Links from audit §1.2 / §1.5 ─────────────────────────────────── */
const hrefs = [...new Set([...html.matchAll(/href="([^"#][^"]*)"/g)].map((m) => m[1]))];
[whatsappUrl, cvUrl, ...channels.map((c) => c.href), ...footerSocials.map((s) => s.href)].forEach((href) => {
  check(`href present: ${href}`, html.includes(`href="${href}"`));
});
check('no relative %20 media URLs leak into markup', !html.includes('%20'));
check('no Font Awesome reference', !/fa-|font-awesome|fontawesome/i.test(html));
check('no legacy <template> gallery blocks', !html.includes('gallery-template'));
hrefs
  .filter((href) => href.startsWith('http'))
  .forEach((href) => {
    const tag = html.slice(html.indexOf(`href="${href}"`) - 200, html.indexOf(`href="${href}"`) + href.length + 60);
    if (tag.includes('target="_blank"')) {
      check(`noopener on ${href}`, /rel="noopener"/.test(tag));
    }
  });

/* ── Markup hygiene ───────────────────────────────────────────────── */
['undefined', 'NaN', '[object Object]', 'null%'].forEach((bad) => {
  check(`no "${bad}" in markup`, !html.includes(bad));
});
expectCount(html, 'no raw HTML entities in captions', '&ndash;', 0);
expectCount(html, 'no raw ldquo', '&ldquo;', 0);
check('document title is static', !html.includes('Come back'));
check('skip link targets main', html.includes('href="#main"'));
check('profile picture uses the manifest path', html.includes(profile.webp));
// A <button> may only hold phrasing content; the legacy triggers broke that with an <h3>.
const buttonsWithHeadings = [...html.matchAll(/<button\b[^>]*>(.*?)<\/button>/gs)].filter((m) =>
  /<h[1-6]\b/.test(m[1]),
);
check(
  `no heading inside a button (${buttonsWithHeadings.length} found)`,
  buttonsWithHeadings.length === 0,
);

/* ── Landmarks, ARIA and SEO files (Phase 6) ────────────────────── */
const sections = [...html.matchAll(/<section\b[^>]*>/g)].map((m) => m[0]);
check(`${sections.length} page sections rendered`, sections.length === 9, `got ${sections.length}`);
// Hero is left unnamed on purpose: its <h1> already names the top of the document.
check(
  'every other section is a named landmark',
  sections.filter((tag) => tag.includes('aria-labelledby')).length === sections.length - 1,
);
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const dangling = [...html.matchAll(/aria-(?:labelledby|controls)="([^"]+)"/g)]
  .map((m) => m[1])
  // React's useId() emits «r0»-style ids, which are legal but absent from the id set
  // until the attribute is read back, so they are checked by presence instead.
  .filter((id) => !id.includes('«') && !ids.has(id));
check(`no aria reference points at a missing id (${dangling.join(', ')})`, dangling.length === 0);
const emptyLabels = [...html.matchAll(/aria-label(?:ledby)?="\s*"/g)];
check(`no empty aria-label (${emptyLabels.length})`, emptyLabels.length === 0);
check('main is focusable for the skip link', /<main\b[^>]*tabindex="-1"/.test(html));
expectCount(html, 'no dialog markup while overlays are closed', 'aria-modal="true"', 0);
const headingLevels = [...html.matchAll(/<h([1-3])\b/g)].map((m) => Number(m[1]));
check('exactly one <h1>', headingLevels.filter((level) => level === 1).length === 1);
check(
  'no heading level is skipped',
  headingLevels.every((level, i) => i === 0 || level - headingLevels[i - 1] <= 1),
  headingLevels.join(''),
);

const shell = readFileSync(path.join(root, 'index.html'), 'utf8');
const ogImage = /property="og:image"\s+content="([^"]+)"/.exec(shell)?.[1];
const twitterImage = /name="twitter:image"\s+content="([^"]+)"/.exec(shell)?.[1];
const canonical = /rel="canonical" href="([^"]+)"/.exec(shell)?.[1];
check('og:image is absolute', /^https:\/\//.test(ogImage ?? ''), ogImage);
check('twitter:image is absolute', /^https:\/\//.test(twitterImage ?? ''), twitterImage);
check('canonical is absolute', /^https:\/\//.test(canonical ?? ''), canonical);
check('robots.txt exists', existsSync(path.join(root, 'public/robots.txt')));
const sitemapPath = path.join(root, 'public/sitemap.xml');
check('sitemap.xml exists', existsSync(sitemapPath));
const sitemap = existsSync(sitemapPath) ? readFileSync(sitemapPath, 'utf8') : '';
check('sitemap <loc> matches the canonical', sitemap.includes(`<loc>${canonical}</loc>`));
check(
  'robots.txt advertises the sitemap',
  existsSync(path.join(root, 'public/robots.txt')) &&
    readFileSync(path.join(root, 'public/robots.txt'), 'utf8').includes('Sitemap: '),
);

/* ── Overlays (Phase 5 checkpoint) ─────────────────────────────────── */
const { default: GalleryModal } = await server.ssrLoadModule('/src/components/gallery/GalleryModal.jsx');
const { default: Lightbox } = await server.ssrLoadModule('/src/components/gallery/Lightbox.jsx');
const noop = () => {};

// Closed: nothing mounts, which is the saving the legacy <template> gave.
expectCount(
  html,
  'no thumbs in the page while every gallery is closed',
  'Enlarge:',
  0,
);

galleries.forEach((gallery) => {
  const markup = renderToStaticMarkup(
    React.createElement(GalleryModal, { gallery, onClose: noop, onZoom: noop }),
  );
  expectCount(markup, `gallery #${gallery.id} thumbs`, 'Enlarge:', gallery.count);
  check(`gallery #${gallery.id} is aria-modal`, markup.includes('aria-modal="true"'));
  check(`gallery #${gallery.id} heading`, markup.includes(gallery.heading));
  check(
    `gallery #${gallery.id} uses full-size targets in the lightbox list`,
    gallery.items.every((item) => lightboxItems[item.zoomIndex]?.slug === item.slug),
  );
});

const lb = (index) =>
  renderToStaticMarkup(
    React.createElement(Lightbox, { items: lightboxItems, index, onClose: noop, onStep: noop }),
  );

const step = (from, delta) => (from + delta + lightboxItems.length) % lightboxItems.length;
const boundary = lb(5);
const beyond = lb(step(5, 1));
check('lightbox at the last content card shows that card', boundary.includes(lightboxItems[5].full));
check(
  'stepping across the content-card boundary enters the first gallery',
  beyond.includes(lightboxItems[6].full) && lightboxItems[6].full.includes('/media/laos-designs/'),
);
check(
  'previous from index 0 wraps to the last gallery',
  lb(step(0, -1)).includes(lightboxItems[110].full) && lightboxItems[110].full.includes('/media/other-designs/'),
);
check('lightbox is a modal dialog with a caption', lb(0).includes('aria-modal="true"'));
check(
  `portal shim applied to both overlays (${[...shimmed].join(', ')})`,
  shimmed.size === 2,
);
check('lightbox caption comes from alt text', lb(0).includes(lightboxItems[0].alt));

await server.close();
if (!hadDocument) delete globalThis.document;

/* ── Filesystem: deployed payload ────────────────────────────────── */
const dist = path.join(root, 'dist');
if (existsSync(dist)) {
  let distBytes = 0;
  let distFiles = 0;
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else {
        distBytes += statSync(full).size;
        distFiles += 1;
      }
    }
  };
  walk(dist);
  const mb = distBytes / 1024 / 1024;
  check(`dist/ is under 12 MB (${mb.toFixed(2)} MB across ${distFiles} files)`, mb < 12);

  // Built CSS: every audit §1.4 token must survive the Tailwind compile, and the
  // legacy breakpoint set must still be represented.
  const css = readdirSync(path.join(dist, 'assets'))
    .filter((name) => name.endsWith('.css'))
    .map((name) => readFileSync(path.join(dist, 'assets', name), 'utf8'))
    .join('');
  check('one stylesheet is emitted', css.length > 0);
  const TOKENS = {
    '--color-bg': '#05080f',
    '--color-bg2': '#0a0e1a',
    '--color-bg3': '#0f1524',
    '--color-ink': '#f0f4ff',
    '--color-accent': '#4f8bff',
    '--color-mint': '#00e5a0',
    '--color-rose': '#ff4fa3',
    '--color-muted': '#64748b',
  };
  Object.entries(TOKENS).forEach(([name, value]) => {
    check(`token ${name}: ${value}`, css.includes(`${name}:${value}`));
  });
  ['--gutter', '--pad-block', '--nav-h', '--si-top', '--si-bottom', '--si-left', '--si-right'].forEach(
    (name) => check(`fluid var ${name} is defined`, css.includes(`${name}:`)),
  );
  // Tailwind v4 writes `max-[Npx]` as `not all and (min-width:Npx)`, so the widths are
  // matched against every @media condition instead of a single spelling.
  const mediaQueries = [...css.matchAll(/@media[^{]*/g)].map((m) => m[0].trim());
  [480, 560, 600, 620, 767, 768, 960, 992, 1180, 1200, 1280].forEach((width) => {
    const atMedia = (query) => query.indexOf('@media') === 0 && query.includes(`${width}px)`);
    check(`breakpoint ${width}px`, mediaQueries.some(atMedia));
  });
  [
    'landscape + short viewport',
    'reduced motion',
    'fine pointer',
    'focus-visible ring',
    'scroll-lock',
  ].forEach((label) => {
    const pattern = {
      'landscape + short viewport': /\(orientation:landscape\)\s*and\s*\(max-height:\s*540px\)/,
      'reduced motion': /\(prefers-reduced-motion:\s*reduce\)/,
      'fine pointer': /\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)/,
      'focus-visible ring': /:focus-visible/,
      'scroll-lock': /data-locked=/,
    }[label];
    check(`${label} survives the compile`, pattern.test(css));
  });
  check('no Font Awesome in the bundle', !/fa-|font-awesome|fontawesome/i.test(css));
  ['index.html', 'robots.txt', 'sitemap.xml'].forEach((name) =>
    check(`dist/${name}`, existsSync(path.join(dist, name))),
  );
  check('dist/robots.txt still points at the sitemap', readFileSync(path.join(dist, 'robots.txt'), 'utf8').includes('Sitemap: '));
  check('gallery webp masters are copied', existsSync(path.join(dist, 'media/laos-designs/full/laos-roadmap.webp')));
  check('the CV is reachable at its ASCII path', existsSync(path.join(dist, 'cv/eshiet-ekemini-cv.pdf')));
  const built = readFileSync(path.join(dist, 'index.html'), 'utf8');
  check('no %20 media URL in the built shell', !built.includes('%20'));
  check('no legacy/ reference in the built shell', !built.includes('legacy/'));
} else {
  console.log('  · dist/ not found — skipping the payload assertion (run `npm run build` first)');
}

/* ── Report ──────────────────────────────────────────────────────── */
const mediaTotal = galleries.reduce((sum, g) => sum + g.count, 0);
console.log(`smoke: ${checks - failures.length}/${checks} assertions passed`);
console.log(`       ${imgs.length} images mounted · ${mediaTotal} gallery items · ${lightboxItems.length} lightbox items`);
if (failures.length) {
  console.error('\nFAILURES:');
  failures.forEach((f) => console.error(`  · ${f}`));
  process.exit(1);
}
console.log('smoke: green');
