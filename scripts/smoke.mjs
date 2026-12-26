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
import zlib from 'node:zlib';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { serviceGroups, serviceRoles } from '../src/data/services.js';
import {
  archives,
  categories,
  countFor,
  portfolioLabels,
  portfolioSection,
  projectMedia,
  projects,
  projectsIn,
  uncatalogued,
} from '../src/data/projects.js';
import { impactStats } from '../src/data/stats.js';
import { evidenceLegend, toolGroups, toolNames, tools, toolsLedger } from '../src/data/tools.js';
import { testimonials } from '../src/data/testimonials.js';
import {
  cvExperience,
  cvFile,
  cvHeader,
  cvPlatforms,
  cvSection,
  cvSkills,
  cvSummary,
} from '../src/data/cv.js';
import {
  dated,
  experienceSection,
  spanOf,
} from '../src/data/experience.js';
import {
  contactChannels,
  email,
  phone,
  footerSocials,
  cvUrl,
  whatsappHref,
} from '../src/data/links.js';
import {
  about,
  contentSection,
  footer,
  hero,
  navCv,
  navItems,
  navLinks,
  pageSections,
  site,
  skills,
  testimonialsSection,
} from '../src/data/site.js';
import {
  contactSection,
  formEndpointHref,
  formEndpointId,
  formFields,
  initialValues,
  hireFacts,
  otherServiceValue,
  serviceOptions,
} from '../src/data/contact.js';
import { payloadFor, postBrief, draftFor, failedSummary, mailtoFor, sendBrief, validateAll } from '../src/utils/contact.js';
import { contentCards, galleries, lightboxItems, profile } from '../src/data/galleries.js';
import { platformNames, videoIntro, videoLinks, videoShelves } from '../src/data/videoShelves.js';
import {
  attributions,
  caseIds,
  cases,
  casesSection,
  growthChart,
  laosMilestones,
  laosOutput,
  laosSpan,
  laosTotal,
  scaleChart,
  shipped,
  shippedTotal,
  TAG_BY_LABEL,
  untaggedResults,
} from '../src/data/caseStudies.js';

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

/** Text as it appears in rendered markup, which is where the assertions look for it. */
const esc = (text) => text.replace(/&/g, '&amp;');

/**
 * …plus the quotes, which React escapes in text as well. Only needed for copy that
 * carries an apostrophe — the client testimonials, which must match word for word.
 */
const escText = (text) => esc(text).replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

/**
 * Whitespace and the dash variants removed, so copy can be compared where it is set differently:
 * year ranges written with an en dash or a hyphen, and PDF text, which is emitted one line at a
 * time and breaks a sentence wherever the column ends.
 */
const flatten = (text) => text.replace(/[\s\u2012\u2013\u2014-]/g, '');

/** Stand-in handler for every component rendered outside the app tree. */
const noop = () => {};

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
        if (!/[\\/](GalleryModal|Lightbox|ProjectDetail)\.jsx$/.test(id)) return null;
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
// A nav item's label, the section it is lit for and the anchor it jumps to are three separate
// strings, so each half is resolved against the rendered markup instead of being assumed equal.
// The Work item is the one that needs it: it is still labelled for the portfolio, and since the
// index came off the page it is lit for and links to the experience timeline.
navLinks.forEach((link) => {
  check(`nav section id #${link.id}`, html.includes(`id="${link.id}"`));
  check(`nav route #${link.href.slice(1)}`, html.includes(`id="${link.href.slice(1)}"`));
  (link.spy ?? [link.id]).forEach((id) => {
    check(`nav spy #${id}`, html.includes(`id="${id}"`));
  });
});
const workLink = navLinks.find((link) => link.label === 'Work');
check(
  'Work in the nav is labelled for the portfolio and lands on the experience timeline',
  workLink.href === '#experience' && workLink.id === 'experience' && workLink.spy === undefined,
  `${workLink.href} · ${workLink.id} · spy ${workLink.spy ?? 'none'}`,
);
['content', 'tools', 'experience', 'testimonials'].forEach((id) => {
  check(`unlisted section id #${id}`, html.includes(`id="${id}"`));
});
// The written cases were deleted from the page. The corpus and its components stay in the repo — and
// are still checked below, rendered on their own — but nothing on the page may link to an anchor
// that no longer mounts.
check('the case-study section is not mounted on the page', !html.includes('<section id="cases"'));
expectCount(html, 'links into the deleted case section', 'href="#case', 0);
// The portfolio index went the same way, one section later: `Work.jsx`, `FilterBar`, `ProjectTile`
// and the index copy all stay in the repo and the section is rendered on its own below, but the page
// neither mounts it nor points at it — which is what the three pins here are for.
check('the portfolio index is not mounted on the page', !html.includes('<section id="work"'));
expectCount(html, 'links into the unmounted index', 'href="#work"', 0);
expectCount(html, 'portfolio tiles on the page', 'data-project="', 0);
// The CV section went the same way: `sections/CV.jsx` and `data/cv.js` stay, and the sheet is rendered on
// its own further down — but the page mounts neither the section nor the footer's route to it, and prints
// none of its copy. The download stays, as the header's item and the hero's link (counted below).
check('the CV section is not mounted on the page', !html.includes('<section id="cv"'));
expectCount(html, 'links into the unmounted CV section', 'href="#cv"', 0);
expectCount(html, 'the CV heading on the page', 'The CV, on', 0);
expectCount(html, 'the sheet\u2019s summary on the page', 'Social Media and Digital Growth Specialist', 0);
check('<main id="main">', html.includes('id="main"'));
expectCount(html, 'nav links', 'class="nav-link', navItems.length);

/* ── What the server is allowed to bake ─────────────────────────────────
   Framer writes a variant's `initial` into the markup it renders, which is the right
   thing above the fold (the hero) and the wrong thing in the site nav, whose links
   have to be visible in the static page and on desktop, where the staggered panel is
   not used at all. Navbar gates that on `armed`, so the delivered HTML carries a
   plain list; the hero bakes its hidden starts and motion.css lifts them again
   through `data-anim`. */
const siteNav = /<nav[^>]*aria-label="Main"[\s\S]*?<\/nav>/.exec(html)?.[0] ?? '';
check(`the static nav is marked (${siteNav.length} chars)`, siteNav.length > 0);
check('the static nav bakes no hidden link', !siteNav.includes('style="opacity') && !siteNav.includes('nav-active-line'));
/* The header's sixth item is the résumé. It is not one of `navLinks`, which the footer's Navigate column
   renders on its own; the two navs that take `navItems` are this one and the hero rail, pinned below. The
   five checks here hold the item itself to the brief: the wording the visitor asked for (pinned literally,
   because it is a quote rather than a derived value), the file rather than an anchor, the `download`
   attribute that makes the click save, the order after Contact, and no spy list so the travelling line
   never lands on it. */
check(
  'the download is the header’s last item, after Contact',
  navItems[navItems.length - 1] === navCv && navLinks[navLinks.length - 1].label === 'Contact',
  navItems.map((link) => link.label).join(' · '),
);
check('the header reads "Download CV" and not "Download the CV"', navCv.label === 'Download CV');
check(
  'it is a route to the file, not to a section',
  navCv.href === cvUrl && !navCv.href.startsWith('#'),
  navCv.href,
);
check(
  'the rendered header link saves the file under the readable name',
  siteNav.includes(`<a href="${navCv.href}" download="${navCv.download}" class="nav-link">${navCv.label}</a>`),
  navCv.download,
);
check('no scroll position can light it', navCv.spy.length === 0);
check(
  'the hero does bake its starts, and marks them',
  /data-anim=""[^>]*style="opacity:0/.test(html) || /style="opacity:0[^>]*data-anim=""/.test(html),
);
// Every hidden start must be reachable by the CSS gate, whatever order the two
// attributes are serialised in — one unguarded element is a blank block forever.
// The scroll shortcuts are the one deliberate exception: they animate a scroll that
// only script can perform, so a visitor without it should not be offered them at all.
const bakedTags = [...html.matchAll(/<[a-z]+[^>]*style="opacity:0[^>]*>/g)].map((m) => m[0]);
const inertWithoutScript = (tag) => /aria-label="(Back to top|Go to footer)"/.test(tag);
const unguarded = bakedTags.filter((tag) => !tag.includes('data-anim') && !inertWithoutScript(tag)).map((tag) => tag.slice(0, 60));
const exceptions = bakedTags.filter(inertWithoutScript).length;
check(
  `${bakedTags.length} baked starts, every one lifted without script${unguarded.length ? ` — ${unguarded.join(' | ')}` : ''}`,
  bakedTags.length > 0 && unguarded.length === 0 && exceptions === 2,
);

/* ── Component counts from audit §1.2 ──────────────────────────────── */
expectCount(html, 'service disciplines', 'service-group', serviceGroups.length);
expectCount(html, 'service roles', 'service-role', serviceRoles.length);
// No portfolio tiles here: the eleven are counted in the index's own render further down, and the
// zero-pin that keeps them off the page sits with the section landmarks above.
// The six archive plates were retired from the section: the marker is kept at zero so a
// re-mounted mosaic cannot come back through a data edit unnoticed.
expectCount(html, 'archive plates', 'data-plate="', 0);
expectCount(html, 'gallery triggers', ' open gallery of ', galleries.length);
expectCount(html, 'impact stats', 'display text-metric mb-[0.3rem]', impactStats.length);
expectCount(html, 'tool tiles', 'basis-[calc(50%_-_0.7rem)]', tools.length);
expectCount(html, 'testimonial cards', 'Rated 5 out of 5 stars', testimonials.length);
expectCount(html, 'contact channels', 'data-channel="', contactChannels.length);
// The hero keeps to two actions — the brief says avoid excessive buttons — plus the contact form's
// submit button. The CV section's download went with the section; the header item is a plain nav link.
expectCount(html, 'btn-base actions', 'btn-base', 3);
expectCount(html, 'footer social links', 'transition-colors hover:text-accent', footerSocials.length);
expectCount(html, 'skill marquee groups', 'marquee-group', 2);
// Both passes carry the whole list — that is what makes the -50% loop seamless, and
// it is the count the doc comment on `skills` claims.
expectCount(html, 'marquee items', 'marquee-item', skills.length * 2);
expectCount(html, 'one contact form', '<form', 1);

/* ── The index, rendered by the suite ──────────────────────────────
   `App.jsx` no longer mounts `Work` — the experience rows are the route into a project file and
   the archive is the route into the files. The section keeps its components and its copy, so
   everything asserted about its markup runs against this render, and the page is pinned only by
   what must be absent from it (see the section landmarks above). */
const { default: WorkSection } = await server.ssrLoadModule('/src/components/sections/Work.jsx');
const filtered = (filter) =>
  renderToStaticMarkup(
    React.createElement(WorkSection, { filter, onFilterChange: noop, onOpen: noop }),
  );
const workMarkup = filtered(null);

/* ── The portfolio: nine disciplines, eleven documented projects ─────────
   The brief is explicit that nothing may be invented, so the suite holds the
   line on provenance as well as on layout. */
check(
  'the nine categories read in the order the brief gave',
  categories.length === 9 &&
    categories.map((category) => category.name).join('|') ===
      [
        'Social Media Management',
        'Social Media Campaigns',
        'Content Creation',
        'UGC Content',
        'Video Editing',
        'AI Content Creation',
        'Community Management',
        'Brand Management',
        'Growth Strategy',
      ].join('|'),
);
check(
  'every category is named and carries a line of copy of its own',
  categories.every((category) => category.id && category.name && category.line),
);
check(
  'every category name renders in the index the suite renders on its own',
  categories.every((category) => workMarkup.includes(esc(category.name))),
);
// Seven of the nine discipline names are still spelled out somewhere on the page — Services, About,
// the engagement rows. "Social Media Campaigns" and "UGC Content" were only ever filter chips, so
// with the index unmounted they read nowhere. Pinned as a count, because the next name to fall off
// the page should cost a line in this suite rather than pass unnoticed.
const namedOnPage = categories.filter((category) => html.includes(esc(category.name)));
check(
  `${namedOnPage.length} of the nine discipline names still read on the page (missing: ${categories
    .filter((category) => !namedOnPage.includes(category))
    .map((category) => category.name)
    .join(', ')})`,
  namedOnPage.length === 7,
);
expectCount(workMarkup, 'filter chips (nine plus All)', 'aria-pressed=', categories.length + 1);
expectCount(html, 'filter chips left on the page', 'aria-pressed=', 0);
check(
  'every project is assigned to at least one category, and only to real ones',
  projects.every(
    (project) =>
      project.categories.length > 0 &&
      project.categories.every((id) => categories.some((category) => category.id === id)),
  ),
);
check(
  'every project states a role, responsibilities and deliverables',
  projects.every(
    (project) =>
      Boolean(project.role) &&
      project.responsibilities?.length > 0 &&
      project.deliverables?.length > 0,
  ),
);
check(
  'every project name renders in the index, which the suite renders on its own',
  projects.every((project) => workMarkup.includes(esc(project.name))),
);
// What the page keeps of the eleven, pinned as two lists rather than derived from `dated`: losing a
// route into a record is a decision somebody has to notice, not a consequence of an array edit. Six
// engagements are opened by an experience row; the five design records are not, and reach a dossier
// only by stepping the spread cycle past the record that was opened.
const OPENED = ['laos-network', 'chaindustry', 'laskill', 'stafi', 'dinari', 'dexari'];
const SPREAD_ONLY = ['cere', 'digishares', 'syntetika', 'colossus', 'junction'];
const byId = (id) => projects.find((project) => project.id === id);
const rowOpens = (id) => dated.some((row) => row.files.some((file) => file.id === id));
check(
  `the ${OPENED.length} engagements an experience row opens still print their name on the page`,
  OPENED.every((id) => rowOpens(id) && html.includes(esc(byId(id).name))),
);
check(
  'the five design records no row opens are named at most twice on the page',
  SPREAD_ONLY.every((id) => byId(id) && !rowOpens(id)) &&
    OPENED.length + SPREAD_ONLY.length === projects.length &&
    SPREAD_ONLY.every((id) => count(html, esc(byId(id).name)) <= 2),
);
check(
  `the ${uncatalogued.map((c) => c.name).join(' and ')} disciplines are offered without a case study in the index`,
  uncatalogued.length === 2 &&
    uncatalogued.every((category) => countFor(category.id) === 0) &&
    workMarkup.includes(esc(portfolioSection.capabilityLead)),
);
// Both closing lines sat under the grid, so they left with the grid. They are pinned as absent rather
// than rewritten: Services still offers UGC and AI content, and nothing on the page now says neither
// has a write-up, nor hands a reader on to the archive from a count of the records.
check(
  'the UGC and AI statement prints nowhere on a page without the index',
  !html.includes(esc(portfolioSection.capabilityLead)),
);
check(
  'and so does the sentence that handed the grid on to the archive',
  !html.includes(esc(portfolioSection.archiveLead)),
);
check(
  'no filter yields an empty grid without saying so',
  categories.every((category) => projectsIn(category.id).length > 0 || category.id === 'ugc' || category.id === 'ai'),
);
// Portfolio imagery comes only from the generated manifest — never an invented file.
check(
  `every project plate resolves to a manifest file (${projectMedia.length} items)`,
  projectMedia.length > 0 &&
    projectMedia.every((item) => item.src.startsWith('/media/') && item.full.startsWith('/media/') && Boolean(item.alt)),
);
check(
  'every project with files shows at least one, and every file belongs to one project',
  projects.every((project) => project.media.length === 0 || project.media.every(Boolean)) &&
    projects.filter((project) => project.media.length > 0).length === 5,
);
check(
  'exactly one moving asset exists in the archive, and it is filed as motion',
  projectMedia.filter((item) => item.kind === 'motion').length === 1,
);
check(
  'the three archives are the three galleries, unchanged',
  archives.length === galleries.length &&
    archives.every((archive) => {
      const gallery = galleries.find((item) => item.id === archive.id);
      return gallery && archive.count === gallery.count && archive.trigger === gallery.trigger;
    }),
);
// Rule 1: a result figure has to be one the pre-migration site already carried.
const LEGACY_METRICS = new Set([
  '30K', '17K', '10k', '5K+', '5K', '2K+', '2K', '500', '600K+', '600K', '20K',
  // The `+` forms are figures the engagement briefs restate as floors, not new numbers.
  '90%', '92%', '85%', '80%',
  'OG', 'Day-1', 'Active', 'Contributor',
]);
const claimed = projects.flatMap((project) => project.results.map((result) => result.num));
check(
  `no campaign statistic was invented (${claimed.filter((num) => !LEGACY_METRICS.has(num)).join(', ')})`,
  claimed.length === projects.filter((project) => project.results.length).length * 3 &&
    claimed.every((num) => LEGACY_METRICS.has(num)),
);
check(
  'the projects without metrics claim none',
  projects.filter((project) => project.results.length === 0).length === 4,
);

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
[whatsappHref, cvUrl, ...contactChannels.map((c) => c.href), ...footerSocials.map((s) => s.href)].forEach((href) => {
  check(`href present: ${href}`, html.includes(`href="${href}"`));
});
// Media paths come out of the manifest already spelled; a percent-encoded *relative* href
// means one was hand-written. The WhatsApp channel is absolute and legitimately encodes an
// opening line, so it is checked by scheme rather than by absence.
check(
  'no relative %20 media URLs leak into markup',
  !hrefs.some((href) => href.includes('%20') && !/^(https?|mailto):/.test(href)),
);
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

/* ── The hero: one portrait, three nav elements, two actions ────────
   The first screen is the piece the whole page is judged on, so its
   composition is asserted rather than eyeballed. */
const heroSection = /<section id="hero"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
check(`the hero renders (${heroSection.length} chars)`, heroSection.length > 0);
check(
  'the hero opens <main>',
  /<main[^>]*>[\s\S]{0,600}?<section id="hero"/.test(html),
);
check(
  'the hero is a full-bleed dark surface',
  heroSection.includes('hero-shell') && heroSection.includes('data-surface="dark"'),
);
// The photograph, then the grade, the scrim and the grain on top of it.
['hero-media', 'hero-grade', 'hero-scrim', 'hero-noise'].forEach((layer) =>
  check(`hero layer .${layer} renders`, heroSection.includes(layer)),
);
check(
  'the portrait comes from the manifest, webp first',
  heroSection.includes('<picture>') &&
    heroSection.includes(profile.webp) &&
    heroSection.includes(profile.jpg),
);
check(
  'the hero image asks for high priority',
  /<img[^>]*hero-img[^>]*>/i.test(heroSection) && /fetchpriority="high"/i.test(heroSection),
);
const heroRail = /<nav[^>]*hero-rail[\s\S]*?<\/nav>/.exec(heroSection)?.[0] ?? '';
expectCount(heroRail, 'rail links', '<a ', navItems.length);
check(
  'the rail carries the wordmark and the six items the header will',
  [site.brand, ...navItems.map((link) => link.label)].every((text) => heroRail.includes(esc(text))),
);
// The rail takes `navItems`, the same list the fixed header renders, because while the first screen is up
// the header is `visibility: hidden` and this row is the page's only navigation. The wordmark is a span,
// so this is the only source of hrefs in here.
const railHrefs = [...heroRail.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
check(
  'the rail repeats the header\'s items in the same order',
  railHrefs.join(' ') === navItems.map((link) => link.href).join(' '),
  railHrefs.join(' '),
);
expectCount(heroRail, 'the file route in the hero rail', cvUrl, 1);
/* The route alone is not the item: without the attribute the click opens the résumé in the tab, which is
   the difference the header's copy of the link was built to keep. */
const railDownload = /<a[^>]*download="([^"]*)"[^>]*>/.exec(heroRail)?.[0] ?? '';
check(
  'and the rail saves the file under the readable name, as the header does',
  railDownload.includes(`download="${navCv.download}"`) && railDownload.includes('hero-rail-link'),
  railDownload || 'no download link in the rail',
);
// Neither wordmark is a route — a brand that links home only scrolls the reader
// back to the screen they are standing on. The rail's own Home link is separate and
// stays; the tagline left with the anchor.
check(
  'the wordmark is a label, not a link, in either header',
  !/<a[^>]*class="hero-rail-brand/.test(heroRail) &&
    /<span[^>]*class="hero-rail-brand/.test(heroRail) &&
    /<nav[^>]*aria-label="Main"[^>]*><span class="display/.test(html) &&
    !html.includes('Digital Portfolio'),
);
check(
  'the headline reads in full, in order',
  [...hero.lines, hero.accent].every((line) => heroSection.includes(esc(line))),
);
// The line breaks are typesetting; the sentence underneath them is the brief. Locked
// verbatim the way the Hire Me copy is, so a re-edit has to be a deliberate one.
check(
  'the headline is the stated sentence, unbroken',
  `${[...hero.lines, hero.accent].join(' ')}${hero.tail}` ===
    'I Manage Social Media Platforms, Create Content, Build Brands & Drive Digital Growth.',
);
check('the supporting sentence is verbatim', heroSection.includes(hero.desc));
expectCount(heroSection, 'hero actions', 'btn-base', 2);
check(
  'the two actions go to the experience timeline and to contact',
  heroSection.includes('href="#experience"') && heroSection.includes('href="#contact"'),
);
// Framer bakes its `initial` opacity into this markup; motion.css lifts it again
// for visitors without script, but only for elements that opt in.
check(
  `animated hero elements opt into the no-JS override (${count(heroSection, 'data-anim')})`,
  count(heroSection, 'data-anim') >= 6,
);
// Two navs on one screen is noise, so the site nav stands down over the hero.
check('the site nav stands down over the hero', html.includes('data-over-hero="true"'));

/* ── About: a feature, not a bio beside a column of cards ─────────
   The section has to carry a portrait, state the discipline, and account for seven areas
   of experience — all asserted here. The name itself lives in the plate caption. */
const aboutSection = /<section id="about"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
check(`the About section renders (${aboutSection.length} chars)`, aboutSection.length > 0);
check(
  'the headline is the stated section label',
  aboutSection.includes(esc(about.titleLead)) && aboutSection.includes(esc(about.titleAccent)),
);
check('the discipline is stated verbatim', aboutSection.includes(esc(about.role)));
check(
  'the biography renders in full',
  about.paragraphs.every((paragraph) =>
    paragraph.split('**').every((frag) => frag.trim() === '' || aboutSection.includes(esc(frag))),
  ),
);
check('no markdown markers leak into markup', !aboutSection.includes('**'));
check(
  'the portrait plate comes from the manifest',
  aboutSection.includes(profile.webp) &&
    /<img[^>]*alt="[^"]*"[^>]*>/.test(aboutSection) &&
    aboutSection.includes('plate'),
);
expectCount(aboutSection, 'numbered experience rows', 'experience-row', about.experience.length);
check(
  'every experience area is named',
  about.experience.every((item) => aboutSection.includes(esc(item.title))),
);
check(
  `the numerals run 01–${String(about.experience.length).padStart(2, '0')}`,
  about.experience.every((_, i) => aboutSection.includes(String(i + 1).padStart(2, '0'))),
);
check('the facts are a description list', aboutSection.includes('<dl') && aboutSection.includes('<dt'));
// The redesign replaces panels with rules — no card may survive in here.
expectCount(aboutSection, 'card panels in About', 'panel', 0);
check(`${count(aboutSection, 'data-anim')} About elements opt into the no-JS override`, count(aboutSection, 'data-anim') >= 8);

/* ── Services: four numbered disciplines, nine roles ────────────── */
const servicesSection = /<section id="services"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
check(`the Services section renders (${servicesSection.length} chars)`, servicesSection.length > 0);
expectCount(servicesSection, 'disciplines', 'service-group', serviceGroups.length);
expectCount(servicesSection, 'roles', 'service-role', serviceRoles.length);
check(
  'the nine roles sit in four categories',
  serviceGroups.length === 4 && serviceRoles.length === 9,
);
// The rail is type only: numeral and title, no plate and no statement. The count below
// is what stops a removed statement from coming back as an empty paragraph.
expectCount(servicesSection, 'images in the Services index', '<img', 0);
const statedGroups = serviceGroups.filter((group) => group.statement);
check(
  'every discipline that states a position renders it',
  statedGroups.every((group) => servicesSection.includes(esc(group.statement))),
);
// A discipline without a statement must render no paragraph at all, not an empty one.
expectCount(servicesSection, 'discipline statement paragraphs', 'max-w-[38ch]', statedGroups.length);
check(
  'every discipline and role title renders',
  [
    ...serviceGroups.map((group) => group.title),
    ...serviceRoles.map((role) => role.name),
  ].every((title) => servicesSection.includes(esc(title))),
);
check(
  'every role lists the services it covers',
  serviceRoles.every((role) => role.services.every((service) => servicesSection.includes(esc(service)))),
);
const withExamples = serviceRoles.filter((role) => role.examples?.length);
check(`${withExamples.length} roles cite project examples`, withExamples.length >= 7);
expectCount(servicesSection, 'project-example lines', 'Done for', withExamples.length);
// Every citation has to resolve to a project the reader can click through to, except
// the two that never were projects: `Cere` is the short form the index has always
// used, and `Myself` is the UGC role's own channel — a body of work, not a client.
const NON_PROJECT_CITATIONS = new Set(['Cere', 'Myself']);
check(
  'cited examples are real projects or designs',
  withExamples
    .flatMap((role) => role.examples)
    .every(
      (name) =>
        NON_PROJECT_CITATIONS.has(name) || projects.some((project) => project.name.includes(name)),
    ),
);
// Editorial index, not SaaS cards: no panels, no disc bullets, no icon tiles.
expectCount(servicesSection, 'card panels in Services', 'panel', 0);
check('no disc bullets in the index', !servicesSection.includes('list-disc'));
// One reveal per rail line (numeral, title, statement where a discipline has one), one
// per role row, plus the heading and its rule. The sentence and link that closed the
// index are gone, which is what took this total from 20 to 19.
check(
  `${count(servicesSection, 'data-anim')} Services elements opt into the no-JS override`,
  count(servicesSection, 'data-anim') ===
    serviceGroups.length * 2 + statedGroups.length + serviceRoles.length + 2,
);

/* ── The work index: rhythm, filters, no cards left standing ───────
   All of this is the suite's own render now — see `workMarkup` above — because the page stopped
   mounting the section. It is what holds the index together if it is ever mounted again, which is
   the reason the components were kept rather than deleted. */
check(`the Work section renders on its own (${workMarkup.length} chars)`, workMarkup.length > 0);
check('the filter bar is a labelled group of toggles', workMarkup.includes('role="group"'));
expectCount(workMarkup, 'twelve-column rhythm classes', 'min-[992px]:col-span-', projects.length);
expectCount(workMarkup, 'the wide frames repeat on the cycle', 'min-[992px]:col-span-8', 2);
expectCount(workMarkup, 'mark-led tiles (projects with no exported files)', 'max-w-[62%]', projects.filter((p) => p.media.length === 0).length);
expectCount(workMarkup, 'image-led tiles', 'h-full w-full object-cover', projects.filter((p) => p.media.length > 0).length);
expectCount(workMarkup, 'the motion badge on the animated tile', 'Motion', 1);
check('the portfolio opens with the largest plate', workMarkup.includes('min-[992px]:col-span-7'));
check('the archive is linked, not duplicated', workMarkup.includes('href="#content"'));
// Editorial gallery: the old card panel must not survive in the index.
expectCount(workMarkup, 'card panels in Work', 'panel', 0);

/* ── The archive: three galleries, and the six plates are gone ────────────
   The plates were this section's opening mosaic. They are still in the generated
   manifest — every one of the six is also an item in a gallery, and the captions the
   plates carried are the captions the project spreads print, because projects.js reads
   its media through `contentCards` first. So the assertions are retirement pins over the
   section's markup plus provenance pins over the data, not counts of what is drawn. */
const contentSectionMarkup = /<section id="content"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
expectCount(contentSectionMarkup, 'plate figures', '<figure', 0);
expectCount(contentSectionMarkup, 'plate zoom controls', 'Enlarge image:', 0);
expectCount(contentSectionMarkup, 'plate markers', 'data-plate=', 0);
check(
  `the ${contentCards.length} plate captions and titles print nowhere in the archive`,
  contentCards.every(
    (card) =>
      !contentSectionMarkup.includes(esc(card.caption)) &&
      !contentSectionMarkup.includes(esc(card.alt)),
  ),
  contentCards.map((card) => card.tag).join(' '),
);
check(
  'the sentence that bridged the plates to the archives left with them',
  contentSection.archiveLead === undefined &&
    !contentSectionMarkup.includes('Each plate above'),
);
check(
  `the ${contentCards.length} retired plates leave no image or claim behind`,
  contentCards.every(
    (card) =>
      galleries.some((gallery) =>
        gallery.items.some(
          (item) => item.slug === card.slug && item.src === card.src && item.full === card.full,
        ),
      ) && Boolean(projects.find((project) => project.media.some((item) => item?.slug === card.slug))),
  ),
);
check(
  'the three archive galleries are still offered',
  contentSectionMarkup.includes(' open gallery of '),
);
/* The shelves are the archive's other half: clips that were never exported files, so they link
   out to the post rather than opening a modal. These pins hold the shape that choice depends on —
   the categories named, each clip printed once, every platform resolving to a glyph, and no tile
   pretending to a poster the archive does not hold. A clip dropped from `videoShelves.js` fails
   the count here rather than quietly shortening the section. */
const shelfMarkup = /<div[^>]*\bdata-shelf[\s\S]*/.exec(contentSectionMarkup)?.[0] ?? '';
check(`the video shelves render (${videoShelves.length} categories)`, shelfMarkup.length > 0);
check(
  'every shelf names itself, states its line and is marked once',
  videoShelves.every(
    (shelf) =>
      shelfMarkup.includes(`data-shelf="${shelf.id}"`) &&
      shelfMarkup.includes(esc(shelf.name)) &&
      shelfMarkup.includes(esc(shelf.line)),
  ) && count(shelfMarkup, 'data-shelf=') === videoShelves.length,
);
check(
  `the lead-in states the ${videoLinks.length} clips and ${videoShelves.length} categories the shelves hold`,
  contentSectionMarkup.includes(esc(videoIntro.line)),
);
check(
  `all ${videoLinks.length} clip links print, each exactly once`,
  videoLinks.length > 0 &&
    new Set(videoLinks.map((link) => link.url)).size === videoLinks.length &&
    videoLinks.every((link) => count(shelfMarkup, `href="${link.url}"`) === 1),
);
check(
  'every clip names a platform that resolves to a glyph and a word',
  videoLinks.every((link) => Boolean(platformNames[link.platform])),
);
check(
  'no shelf tile claims an image the archive does not hold',
  !shelfMarkup.includes('<img'),
);
// The section's own sentence was replaced: it names kinds of output now rather than a count, so
// every quantity the archive holds still has to come off the triggers (54 / 46 / 5) instead.
check(
  'the archive states its sentence under the heading',
  contentSectionMarkup.includes(esc(contentSection.sub)),
);
expectCount(contentSectionMarkup, 'the retired quantity claim inside the archive', '50+', 0);
check(
  'the 2.4 MB animated master is never loaded on the page',
  !html.includes('/media/laos-memes/full/'),
);
check(
  'the archive stops at its own galleries now that the cases are off the page',
  !contentSectionMarkup.includes('href="#cases"') &&
    !contentSectionMarkup.includes('is written up in'),
);
check(
  'no section renders a missing copy key as "undefined"',
  !html.includes('undefined'),
  'a data key the components read does not exist',
);
expectCount(contentSectionMarkup, 'the motion badge on the animated plate', 'Motion', 0);

/* ── The case studies: five dossiers, every figure traceable ──────────
   The section is no longer mounted on the page, so the dossiers are rendered here on their
   own instead of being cut out of `html`: the write-ups are still in the repository, and the
   brief forbids invented results, so the suite keeps checking provenance rather than
   appearance — a case may not carry a number the portfolio record does not, a figure may not
   appear without its attribution tag, and a chart may not exist unless the underlying data
   does. Remounting the section would therefore find these checks already green. */
const caseModule = await server.ssrLoadModule('/src/components/cases/CaseStudies.jsx');
const casesMarkup = renderToStaticMarkup(
  React.createElement(caseModule.CaseStudies, { onOpenProject: () => {}, onOpenGallery: () => {} }),
);
check(`the case corpus still renders on its own (${casesMarkup.length} chars)`, casesMarkup.length > 0);
expectCount(casesMarkup, 'case dossiers', 'data-case="', cases.length);
check(
  'the two engagements the brief named are written up, and written up first',
  cases.length === 5 && caseIds[0] === 'laos-network' && caseIds[1] === 'chaindustry',
  caseIds.join(', '),
);
check(
  'the section heading is the case-study promise, not a generic label',
  casesMarkup.includes(esc(casesSection.titleLead)) && casesMarkup.includes(esc(casesSection.titleAccent)),
);
check(
  'the five dossiers are jumpable from the index rail',
  cases.every((item) => casesMarkup.includes(`href="#case-${item.id}"`) && casesMarkup.includes(`id="case-${item.id}"`)),
);
// Every one of the eleven required fields, per case, and each one on the page.
const REQUIRED_LISTS = ['objectives', 'challenges', 'strategy', 'execution', 'tools'];
check(
  'every case carries all eleven fields',
  cases.every(
    (item) =>
      Boolean(item.name) &&
      Boolean(item.industry) &&
      Boolean(item.role) &&
      item.background.length > 80 &&
      REQUIRED_LISTS.every((key) => Array.isArray(item[key]) && item[key].length > 0) &&
      item.results.length > 0 &&
      Boolean(item.lesson) &&
      Boolean(item.evidence),
  ),
);
[
  casesSection.labels.results,
  casesSection.labels.background,
  casesSection.labels.objectives,
  casesSection.labels.challenges,
  casesSection.labels.strategy,
  casesSection.labels.execution,
  casesSection.labels.tools,
  casesSection.labels.lesson,
].forEach((field) => {
  check(`the “${field}” block prints in every case`, count(casesMarkup, esc(field)) === cases.length);
});
check(
  'no case study disagrees with the portfolio record it came from',
  cases.every((item) => {
    const project = projects.find((entry) => entry.id === item.id);
    return (
      Boolean(project) &&
      item.name === project.name &&
      item.role === project.role &&
      item.period === project.period &&
      item.results.length === project.results.length &&
      item.results.every((result) =>
        project.results.some((entry) => entry.label === result.label && entry.num === result.num),
      )
    );
  }),
);
check(
  'no case study carries a statistic the pre-migration site did not',
  cases.every((item) => item.results.every((result) => LEGACY_METRICS.has(result.num))),
  cases.flatMap((item) => item.results.map((result) => result.num)).join(' '),
);
check(
  'every result carries one of the three attribution tags',
  untaggedResults.length === 0 &&
    cases.every((item) =>
      item.results.every((result) => attributions.some((tag) => tag.id === result.attribution)),
    ),
);
check(
  'community-wide figures are never tagged as mine',
  cases.every((item) =>
    item.results
      .filter((result) => /Members|Followers|Trades|Onboards/.test(result.label))
      .every((result) => result.attribution === 'community'),
  ),
);
// A label is a key into the attribution table as well as display text. One that nobody listed
// falls through to `reported`, which is how a community-wide count becomes an apparent claim.
check(
  'every result label is listed in the attribution table rather than defaulting',
  projects.every((project) =>
    project.results.every((result) =>
      Object.prototype.hasOwnProperty.call(TAG_BY_LABEL, result.label),
    ),
  ),
  projects.flatMap((project) => project.results.map((result) => result.label)).join(' · '),
);
check(
  'the three tags are defined once, at the top of the section',
  attributions.length === 3 &&
    attributions.every((tag) => count(casesMarkup, esc(tag.name)) >= 1) &&
    casesMarkup.includes(esc(casesSection.legendLead)),
);
// Charts only where the data supports them.
check(
  'a growth comparison exists only where a growth figure was reported',
  growthChart.length ===
    cases.filter((item) => item.results.some((r) => /Growth/.test(r.label))).length &&
    // Pinned, because a record is free to caption its figure `Community Growth` and a chart that
    // quietly lost a bar would otherwise still satisfy the equality above.
    growthChart.length === 4 &&
    growthChart.every((item) => item.from === 100 && item.to > 100 && item.to === 100 + Number.parseInt(item.as, 10)),
  growthChart.map((item) => `${item.id}:${item.as}`).join(' '),
);
check(
  'only the four communities with a size are charted, largest first',
  scaleChart.length === 4 && scaleChart.every((item, i, all) => i === 0 || all[i - 1].value >= item.value),
  scaleChart.map((item) => item.num).join('/'),
);
check(
  'output is counted from the manifest, not remembered',
  shipped.map((item) => item.count).join('/') === '54/46/5' &&
    shippedTotal === galleries.reduce((sum, gallery) => sum + gallery.count, 0) &&
    casesMarkup.includes(String(shippedTotal)),
);
check(
  'the monthly chart is a file count whose parts add up',
  laosOutput.reduce((sum, month) => sum + month.count, 0) === laosSpan.stamped &&
    laosSpan.stamped < laosTotal &&
    laosOutput.length <= laosSpan.calendar,
  `${laosSpan.stamped}/${laosTotal} across ${laosSpan.months}/${laosSpan.calendar}`,
);
check(
  'only LAOS gets a dated timeline, because only its files carry dates',
  count(casesMarkup, esc(casesSection.labels.timeline)) === 1 &&
    count(casesMarkup, esc(casesSection.labels.milestones)) === 1 &&
    cases.filter((item) => item.dated).length === 1,
);
check(
  'every milestone falls inside the period the archive actually spans',
  laosMilestones.length === 5 &&
    laosMilestones.every(
      (moment) => moment.key >= laosOutput[0].key && moment.key <= laosOutput.at(-1).key,
    ) &&
    laosMilestones.every((moment) => moment.key >= '2024-12' && moment.key <= '2026-01'),
  laosMilestones.map((moment) => `${moment.key} ${moment.label}`).join(' | '),
);
// Tools: documented in the record itself or in the platform grid, never assumed.
const TOOL_NAMES = new Set(tools.map((tool) => tool.name));
check(
  'every tool named is one the record or the platform grid already carries',
  cases.every(
    (item) =>
      item.tools.length > 0 &&
      item.tools.every(
        (tool) => TOOL_NAMES.has(tool) || JSON.stringify(projects.find((p) => p.id === item.id)).includes(tool),
      ),
  ),
  cases.map((item) => item.tools.join('+')).join(' '),
);
check(
  'the engagement that left no files says so instead of showing an archive',
  cases.filter((item) => item.archives.length === 0).length === 4 &&
    count(casesMarkup, 'No exported files from this one') === 4 &&
    cases[0].archives.length === 2,
);
check(
  'what is missing is stated: no reach or conversion trend is invented',
  casesMarkup.includes(esc(casesSection.methodology.gapLead)) &&
    casesMarkup.includes(esc(casesSection.methodology.body)),
);
// The section stays light and adds no new chrome to the page.
expectCount(casesMarkup, 'card panels in Cases', 'panel', 0);
expectCount(casesMarkup, 'primary buttons in Cases', 'btn-base', 0);
expectCount(casesMarkup, 'dialogs in Cases', 'aria-modal', 0);
expectCount(casesMarkup, 'images in Cases (text and rules only)', '<img', 0);
// Five dossiers (heading, results, lesson each) plus every chart row and the
// measurement heading: a drop here means a reveal was lost, not just a class.
check(`${count(casesMarkup, 'data-anim')} Cases elements opt into the no-JS override`, count(casesMarkup, 'data-anim') >= 35);

/* ── The experience timeline: five stated engagements, no invention ──────
   The section prints rows and nothing else: the scale, the legend, the heading and the
   per-row CV cross-reference were taken out, and the rows are now stated in
   `experience.js` rather than assembled out of the portfolio record. So the suite no
   longer asks the rows to repeat the tiles — they are written wider than the tiles on
   purpose — and holds what still has to be true: every row stands for an engagement the
   record holds, none claims a longer tenure than the record supports, every bullet
   reached the page, and every route into the evidence lands. */
const experienceMarkup = /<section id="experience"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
check(`the Experience section renders (${experienceMarkup.length} chars)`, experienceMarkup.length > 0);
// The nav's Work item opens here, so the section has to say so out loud — and say it the way
// every other section does, since Services runs straight into it: display line, italic accent
// word, hairline under it, and nothing hidden.
check(
  'the experience section is headed in the open',
  experienceMarkup.includes('id="experience-heading"') && !experienceMarkup.includes('sr-only'),
  `${experienceSection.titleLead} ${experienceSection.titleAccent}`,
);
check(
  'the work experience heading is set at the scale the other section headings use',
  experienceMarkup.includes('text-display-3 mb-[1.15rem]'),
);
check(
  'the work experience heading accents its second word in the display italic',
  experienceMarkup.includes(`<em class="text-accent">${experienceSection.titleAccent}${experienceSection.titleTail}</em>`),
);
expectCount(experienceMarkup, 'a hairline rules under the heading', 'hairline', 1);
/** Only the classes of a section's h2 — its make, not its words. */
const headingClasses = (markup, id) =>
  /class="([^"]*)"/.exec(new RegExp(`<h2[^>]*id="${id}"[^>]*>`).exec(markup)?.[0] ?? '')?.[1] ?? '';
check(
  'work experience opens on the same heading make services does, not a copy of it',
  headingClasses(experienceMarkup, 'experience-heading') ===
    headingClasses(servicesSection, 'services-heading') &&
    headingClasses(experienceMarkup, 'experience-heading').length > 0,
  headingClasses(experienceMarkup, 'experience-heading'),
);
expectCount(experienceMarkup, 'dated engagement rows', 'data-engagement="', dated.length);
// The undated design register was deleted from the section. Its copy is pinned to zero rather
// than simply unreferenced, so it cannot be reinstated by a data edit nobody checks.
expectCount(experienceMarkup, 'no undated register survives the section', 'No date on record', 0);
expectCount(
  experienceMarkup,
  'no register lead survives the section',
  'Single briefs rather than roles',
  0,
);
check(
  'every row stands for engagements the portfolio record actually holds',
  dated.every(
    (row) =>
      row.projects.length > 0 &&
      row.files.length === row.projects.length &&
      row.projects.every((id) => projects.some((project) => project.id === id)),
  ),
  dated.map((row) => `${row.id}:${row.projects.join('+')}`).join(' '),
);
check(
  'no row claims a longer tenure than the record gives the same engagement',
  dated.every((row) =>
    row.projects.every((id) => {
      const recorded = spanOf(projects.find((project) => project.id === id).period);
      return Boolean(recorded) && row.span.from >= recorded.from && row.span.to <= recorded.to;
    }),
  ),
  dated.map((row) => `${row.id}:${row.span.from}-${row.span.to}`).join(' '),
);
check(
  'every row names the client the record holds it under',
  dated.every((row) =>
    row.projects.every((id) => {
      const project = projects.find((entry) => entry.id === id);
      return row.org.toLowerCase().includes(project.name.toLowerCase());
    }),
  ),
);
check(
  'the dated engagement the timeline leaves out is the one the CV has no line for',
  projects
    .filter((project) => project.period && !dated.some((row) => row.projects.includes(project.id)))
    .map((project) => project.id)
    .join() === 'syntetika',
);
// The foot that reconciled these rows with the CV was deleted, so the timeline states nothing about
// the document below it; the CV section carries that disclosure on its own. Pinned as an absence
// check, because the sentence would otherwise be free to come back through a data edit.
check(
  'the timeline carries no footnote of its own',
  experienceSection.labels.footNote === undefined,
);
expectCount(experienceMarkup, 'the timeline names the omitted engagement', 'Syntetika', 0);
// The CV rows were rewritten into the timeline's wording, so the CV's old name for the merged line
// belongs to nothing on the page now. Checked across the whole document rather than across the
// timeline, which is where it used to be pinned as the two sections' differing voice.
expectCount(html, 'the CV’s retired name for the merged row', 'Early Community Roles', 0);
check(
  'every dated row states a title, an organisation, a period, its channels and its work',
  dated.every(
    (row) =>
      Boolean(row.title) &&
      Boolean(row.org) &&
      Boolean(row.period) &&
      Boolean(row.platforms) &&
      row.bullets.length > 0 &&
      row.bullets.every((line) => line.length > 20 && experienceMarkup.includes(esc(line))),
  ),
);
check(
  'no bullet carries a leading dash, because the list marker already prints one',
  dated.every((row) =>
    row.bullets.every((line) => !/^[-\u2013\u2014]/.test(line) && line === line.trim()),
  ),
);
/** The briefs the deleted register used to list: design files of their own, no engagement row. */
const designBriefs = projects.filter(
  (project) => project.archives?.length && !dated.some((row) => row.projects.includes(project.id)),
);
check(
  'the four archived design briefs stay in the portfolio and out of the timeline',
  designBriefs.length === 4 &&
    designBriefs.every(
      (project) =>
        !experienceMarkup.includes(esc(project.name)) &&
        project.deliverables.every((item) => !experienceMarkup.includes(esc(item))),
    ),
  designBriefs.map((project) => project.id).join(' '),
);
// The bars are gone, so the years on the organisation line are the only measurement left on
// a row: check they state the same years the period does. The counted duration was removed
// too, so no row may still print one.
const yearsOf = (text) => (text.match(/\d{4}/g) || []).join('-');
check(
  'the years each row prints are the ones its period states',
  dated.every((row) => yearsOf(row.periodLabel) === yearsOf(row.period)),
  dated.map((row) => row.periodLabel).join(' · '),
);
expectCount(experienceMarkup, 'no row counts how long it ran', 'calendar year', 0);
expectCount(experienceMarkup, 'no bar track survives the section', 'grid-template-columns:repeat(', 0);
// Each dated row carries its years on the organisation's own line, and the rows pair two
// across once the shell is wide enough. Pinned because every other check here reads the data,
// not the layout: a row that lost its date, or a list that stopped pairing, would otherwise pass
// unnoticed.
expectCount(
  experienceMarkup,
  'every dated row carries its years on the organisation line',
  'ml-[0.85rem] whitespace-nowrap text-muted',
  dated.length,
);
expectCount(
  experienceMarkup,
  'the dated rows pair two across on a wide screen',
  'min-[1180px]:grid-cols-2',
  1,
);
// Paired rows share a floor. Entries are not the same length, so each one stretches to its
// cell and pins its hand-off chips to the bottom: without that, the shorter entry of a pair
// floats its chips several lines above its neighbour's.
expectCount(
  experienceMarkup,
  'every row stretches to the height of its cell',
  'relative flex flex-1 flex-col border-t',
  dated.length,
);
expectCount(
  experienceMarkup,
  'every row pins its chips to the foot of the entry',
  'mt-auto flex flex-wrap items-center gap-[0.5rem] pt-[1.5rem]',
  dated.length,
);
expectCount(
  experienceMarkup,
  'no list in the section carries a label gutter',
  // Deliberately a fragment rather than the whole utility: Tailwind scans this file, so writing
  // the full class would compile the very rule this check exists to see disappear. It also covers
  // the mirrored order the register used to offer, so that check went with it.
  'minmax(0,8.5rem)',
  0,
);
// The dossier hand-off went out with the case section: every row routes to its project file and
// nowhere else, so the chip count is exactly the number of records the rows cover.
const fileButtons = dated.reduce((sum, row) => sum + row.files.length, 0);
check(
  `the ${fileButtons} project-file chips are the only hand-offs the rows offer`,
  count(experienceMarkup, 'class="chip"') === fileButtons &&
    !experienceMarkup.includes('href="#case'),
  `${fileButtons} routes across ${dated.length} rows`,
);
// A row that covers two communities has to answer for both: the CV section links Dinari
// and Dexari into the timeline, so neither anchor may go missing when one row carries them.
const coveredFiles = dated.reduce((sum, row) => sum + row.projects.length, 0);
check(
  'every engagement a row covers can be opened from it, and is anchored for the CV to point at',
  count(experienceMarkup, esc(experienceSection.labels.projectFile)) === coveredFiles &&
    dated.every((row) => row.projects.every((id) => html.includes(`id="engagement-${id}"`))),
  `${coveredFiles} files across ${dated.length} rows`,
);
// The foot that filled the band under the rows is gone, so the boundary is paid once: the timeline
// contributes nothing at its foot and the archive opens at a shortened pad instead of a full break.
const expOpenTag = /<section id="experience"[^>]*>/.exec(experienceMarkup)?.[0] ?? '';
check(
  'Experience pays nothing at its foot, leaving one gap to the archive',
  expOpenTag.includes('pb-0'),
  expOpenTag,
);
const contentOpenTag = /<section id="content"[^>]*>/.exec(html)?.[0] ?? '';
check(
  'the archive carries that gap, shortened from a full section break',
  contentOpenTag.includes('pt-[clamp(4.5rem'),
  contentOpenTag,
);
expectCount(experienceMarkup, 'card panels in Experience', 'panel', 0);
expectCount(experienceMarkup, 'images in Experience (type and rules only)', '<img', 0);
expectCount(experienceMarkup, 'dialogs in Experience', 'aria-modal', 0);
check(
  `${count(experienceMarkup, 'data-anim')} Experience elements opt into the no-JS override`,
  count(experienceMarkup, 'data-anim') >= 6,
);

/* ── The CV: the download works, and the record is held to it ────────────────
   The section is no longer mounted on the page, so the sheet is rendered here on its own instead of
   being cut out of `html` — the arrangement the case studies and the portfolio index keep. The data
   stays load-bearing because the download does: "ensure the download works correctly" is still checked
   against the bytes on disk rather than trusted, and the decode below still requires the file to carry
   every string this sheet prints. Remounting the section would find these checks already green. */
const cvModule = await server.ssrLoadModule('/src/components/sections/CV.jsx');
const cvMarkup = renderToStaticMarkup(React.createElement(cvModule.default));
check(`the CV sheet renders on its own (${cvMarkup.length} chars)`, cvMarkup.length > 0);
const cvDisk = path.join(root, 'public', ...cvFile.url.split('/').filter(Boolean));
const cvBytes = existsSync(cvDisk) ? readFileSync(cvDisk) : null;
check(`the linked CV exists at ${cvFile.url}`, Boolean(cvBytes));
check(`it is the ${cvFile.bytes} bytes the page states`, cvBytes?.length === cvFile.bytes);
check(
  'it is a well-formed PDF, header and trailer intact',
  cvBytes?.subarray(0, 8).toString('latin1') === '%PDF-1.4' &&
    cvBytes?.toString('latin1').trimEnd().endsWith('%%EOF'),
);
check(
  `it is the ${cvFile.pages} ${cvFile.pages === 1 ? 'page' : 'pages'} the page states`,
  (cvBytes?.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length === cvFile.pages,
);
check(
  'every route to the file saves rather than navigates, under a readable filename',
  count(heroSection, `download="${cvFile.filename}"`) === 2 &&
    siteNav.includes(`download="${cvFile.filename}"`),
  `${count(heroSection, `download="${cvFile.filename}"`)} in the hero · ${count(siteNav, `download="${cvFile.filename}"`)} in the header`,
);
expectCount(html, 'download attributes (header, hero rail, hero action row)', 'download="', 3);
check(
  'every part of the résumé reaches the sheet the download is held to',
  [cvHeader.name, cvHeader.title, ...cvHeader.contact, cvSummary, ...cvSkills, ...cvPlatforms].every(
    (text) => typeof text === 'string' && cvMarkup.includes(esc(text)),
  ) &&
    cvExperience.every(
      (entry) =>
        cvMarkup.includes(esc(entry.org)) &&
        cvMarkup.includes(esc(entry.role)) &&
        cvMarkup.includes(esc(entry.period)) &&
        entry.points.every((point) => cvMarkup.includes(esc(point))),
    ),
);
check('the section introduces the sheet it prints', cvMarkup.includes(esc(cvSection.sub)));
/* The headline used to promise `one page`, which was true of the download until it was replaced with
   the current document — two pages, as the row under the button states. So the heading is pinned to
   what the sheet actually is (it is set out on this page; the file's length belongs to the facts row),
   and the retired claim is pinned absent page-wide, since nothing else on the site has any use for it. */
check(
  'the CV is headed for the sheet it prints',
  cvMarkup.includes(esc(cvSection.titleLead)) &&
    cvMarkup.includes(`<em class="text-accent">${cvSection.titleAccent}</em>${cvSection.titleTail}`),
  `${cvSection.titleLead} ${cvSection.titleAccent}${cvSection.titleTail}`,
);
expectCount(html, 'the length claim the download gave up', 'one page', 0);

/* ── The download, read back ─────────────────────────────────────────────────
   The PDF is supplied by hand, and that is precisely the state that let it drift once before: the
   page copy moved, the file behind the button stayed where it was, and nothing on the site could
   tell. So the file is decoded here and read against `src/data/cv.js` — every string the sheet
   prints has to be inside it, and the copy the sheet gave up has to be absent from it. A stale
   download is now a failing assertion rather than something a visitor discovers. ReportLab writes
   its content streams ASCII85 outside Flate, so both layers come off before the text operators can
   be read; the strings inside them are also what makes the text selectable, so a file that decodes
   to nothing fails the first check below rather than passing one that only counts bytes. */

/* WinAnsi, the encoding the base-14 fonts use: the bytes above ASCII that carry typographic marks. */
const WINANSI = {
  0x80: '\u20ac', 0x82: '\u201a', 0x83: '\u0192', 0x84: '\u201e', 0x85: '\u2026', 0x86: '\u2020',
  0x87: '\u2021', 0x88: '\u02c6', 0x89: '\u2030', 0x8a: '\u0160', 0x8b: '\u2039', 0x8c: '\u0152',
  0x8e: '\u017d', 0x91: '\u2018', 0x92: '\u2019', 0x93: '\u201c', 0x94: '\u201d', 0x95: '\u2022',
  0x96: '\u2013', 0x97: '\u2014', 0x98: '\u02dc', 0x99: '\u2122', 0x9a: '\u0161', 0x9b: '\u203a',
  0x9c: '\u0153', 0x9e: '\u017e', 0x9f: '\u0178',
};
const winAnsi = (buf) =>
  [...buf]
    .map((code) => (code >= 0x80 && code <= 0x9f ? WINANSI[code] ?? '' : String.fromCharCode(code)))
    .join('');

/**
 * ASCII85 as ReportLab writes it: `z` is the only shortcut, and every other character — `u` and `Z`
 * included, both of which look like control characters and are not — is data. A short final group is
 * padded with `u` up to five characters before its 32-bit value is taken, and only the first n-1 bytes
 * of that value are real. Dropping the pad characters instead of padding corrupts the deflate trailer
 * that follows, and inflate then reports Z_DATA_ERROR on a stream that is otherwise valid.
 */
const a85Decode = (text) => {
  const chars = text.replace(/\s/g, '').replace(/~>[\s\S]*$/, '');
  const out = [];
  let quad = 0;
  let n = 0;
  for (let i = 0; i < chars.length; i += 1) {
    const c = chars.charCodeAt(i);
    if (c === 122) {
      out.push(0, 0, 0, 0);
      continue;
    }
    if (c < 33 || c > 117) continue;
    quad = quad * 85 + (c - 33);
    n += 1;
    if (n === 5) {
      out.push((quad >>> 24) & 255, (quad >>> 16) & 255, (quad >>> 8) & 255, quad & 255);
      quad = 0;
      n = 0;
    }
  }
  if (n > 1) {
    const real = n;
    while (n < 5) {
      quad = quad * 85 + 84;
      n += 1;
    }
    for (let i = 0; i < real - 1; i += 1) out.push((quad >>> (24 - 8 * i)) & 255);
  }
  return Buffer.from(out);
};

/** A content stream as drawn operators, or null: raw bytes and ASCII85 each tried uncompressed,
 *  zlib-wrapped and raw, so another producer's filter stack still decodes. `) Tj` is the test that a
 *  candidate really is page content rather than a font or an image that happened to inflate. */
const pdfContent = (chunk) => {
  for (const candidate of [chunk, a85Decode(chunk.toString('latin1'))]) {
    const asText = candidate.toString('latin1');
    for (const unzip of [zlib.inflateSync, zlib.inflateRawSync]) {
      let out;
      try {
        out = unzip(candidate);
      } catch {
        continue;
      }
      if (/\)\s*Tj/.test(out.toString('latin1'))) return out;
    }
    if (/^[ -~\n\r\t]+$/.test(asText) && /\)\s*Tj/.test(asText)) return candidate;
  }
  return null;
};

/** Every string a page shows, in stream order — reading order for this document. */
const pdfStrings = (buffer) => {
  const raw = buffer.toString('latin1');
  const found = [];
  const streamRe = /stream\r?\n/g;
  let m;
  while ((m = streamRe.exec(raw))) {
    const start = m.index + m[0].length;
    const end = raw.indexOf('endstream', start);
    if (end < 0) break;
    const content = pdfContent(buffer.subarray(start, end));
    if (content) {
      const lit = /\((?:\\.|[^\\()])*\)/g;
      let t;
      while ((t = lit.exec(content.toString('latin1')))) {
        const body = t[0]
          .slice(1, -1)
          .replace(/\\([()\\])/g, '$1')
          .replace(/\\(\d{1,3})/g, (_, octal) => String.fromCharCode(parseInt(octal, 8)));
        found.push(winAnsi(Buffer.from(body, 'latin1')));
      }
    }
    /* Advance the whole way past `endstream`, which contains `stream`: landing on its `s` re-matches
       the keyword and the next page's content is never found. */
    streamRe.lastIndex = end + 'endstream'.length;
  }
  return found;
};

const cvPdfLines = cvBytes ? pdfStrings(cvBytes) : [];
const cvPdfText = cvPdfLines.join('\n');
check(
  `the download carries selectable text (${cvPdfLines.length} strings, ${cvPdfText.length} chars)`,
  cvPdfLines.length > 50 && cvPdfText.length > 3000,
);
const cvPdfNeedles = [
  cvHeader.name,
  cvHeader.title,
  ...cvHeader.contact,
  cvSummary,
  ...cvSkills,
  ...cvExperience.flatMap((entry) => [entry.org, entry.platforms, entry.role, entry.period, ...entry.points]),
  ...cvPlatforms,
];
const cvPdfMissing = cvPdfNeedles.filter((needle) => !cvPdfText.includes(needle) && !flatten(cvPdfText).includes(flatten(needle)));
check(
  `the download says every line the sheet prints (${cvPdfNeedles.length} strings)`,
  cvPdfMissing.length === 0,
  cvPdfMissing.map((needle) => needle.slice(0, 48)).join(' | ') || 'all present',
);
/* And the reverse: the rows taken off the sheet are gone from the file too, so the two cannot be
   quietly holding different versions of the résumé again. `platforms.` counts once — the summary ends
   with a full stop in the document, which is why the page copy carries one now. */
expectCount(cvPdfText, 'the old employer missing from the download', 'Syntetika', 0);
expectCount(cvPdfText, 'the country missing from the download', 'Nigeria', 0);
expectCount(cvPdfText, 'the retired language row in the download', 'Language', 0);
expectCount(cvPdfText, 'the retired platform in the download', 'GitHub', 0);
expectCount(cvPdfText, 'the retired website in the download', 'moderator-website', 0);
expectCount(cvPdfText, 'the retired second job title in the download', 'Community Moderator', 0);
expectCount(cvPdfText, 'the retired experience heading in the download', 'Early Community Roles', 0);
expectCount(cvPdfText, 'the summary’s closing full stop', 'platforms.', 1);
/* The summary and the skill list were rewritten to the current version of the document, so the two
   strings below belong to nothing anywhere: not on the page, and — the decode above is what proves it
   — no longer in the download either. Pinned across the whole document, because either one printing
   would mean the sheet had gone back to transcribing an older printing of the file. */
expectCount(html, 'the summary the PDF opens with', 'Social media and community professional', 0);
expectCount(html, 'the platforms that used to sit inside the first skill line', 'Discord etc.', 0);
// The contact row is the page's only place that could name a country or offer remote working; the
// +234 number stays, so a reader can still place it, and About keeps the continent and the timezone.
expectCount(html, 'the CV line that gave the country and remote working', 'Nigeria', 0);
/* The language row is off the sheet and GitHub is out of the platform list, so the six names the CV
   row prints are now a subset of the seven tiles above it. Neither prints in the download either — the
   file the button offers has the same list — while About keeps `Languages: English` and the footer is
   the only GitHub route left on the site. */
expectCount(cvMarkup, 'the retired language row', 'Language', 0);
expectCount(cvMarkup, 'the language the retired row carried', 'English', 0);
expectCount(cvMarkup, 'the platform the list gave up', 'GitHub', 0);
expectCount(cvMarkup, 'the platform that took its place', 'TikTok', 1);
check(
  'the block is titled for what it now holds',
  cvSection.labels.platforms === 'Platforms',
);
/* The website row was the sheet's last transcribed line after the header. The address is still the
   domain this page is served from (site.js, canonical, og:url, sitemap) and still sits unread in
   links.js as `socials.website` — it is just no longer copy, on the page or in the download (see the
   absence pinned by the decode above). The heading is matched as an only-child string because a core
   skill line carries the same word. */
expectCount(cvMarkup, 'the retired website block', '>Website<', 0);
expectCount(cvMarkup, 'the address the retired block printed', 'moderator-website', 0);
check(
  'the website row left its label behind with it',
  cvSection.labels.website === undefined,
);
// Every skill line and every duty is its own ruled row, and nothing else in the sheet uses the tick.
expectCount(
  cvMarkup,
  'ruled rows in the sheet (skill lines and duties together)',
  'tick-item',
  cvSkills.length + cvExperience.reduce((sum, entry) => sum + entry.points.length, 0),
);
// Years can be written with an en dash or a hyphen; `flatten` (with the text helpers) compares the digits.
const cvLineOf = (row) =>
  cvExperience.find((entry) => (entry.grouped ?? [entry]).map((item) => item.id).join() === row.projects.join());
check(
  'the timeline and the CV cover the same engagements, one row per line the CV carries',
  cvExperience.every((entry) => dated.some((row) => row.projects.join() === (entry.grouped ?? [entry]).map((item) => item.id).join())) &&
    dated.every((row) => Boolean(cvLineOf(row))),
  dated.map((row) => row.projects.join('+')).join(' | '),
);
/* The CV rows were rewritten into this section's wording, so the two no longer disagree anywhere.
   Two used to: StaFi ran back to 2024 and the merged Dinari line to 2025 on one side only, and a
   check held that gap open on purpose, beside another that forbade a timeline row from carrying the
   CV's role wording. Both are gone, and what replaces them is the opposite promise — the note under
   the file facts tells visitors the two match word for word, so the claim has to be falsifiable.
   Lines are paired by the project ids they cover, never by name, so a retitled row still finds its
   partner. */
const cvMismatches = cvExperience.flatMap((entry) => {
  const row = dated.find((item) => item.projects.join() === (entry.grouped ?? [entry]).map((item2) => item2.id).join());
  if (!row) return [`CV line ${entry.id} has no timeline row`];
  const drift = [];
  if (row.title !== entry.role) drift.push(`${entry.id}: role`);
  if (flatten(row.period) !== flatten(entry.period)) drift.push(`${entry.id}: dates`);
  if (row.platforms !== entry.platforms) drift.push(`${entry.id}: channels`);
  if (row.bullets.join('\n') !== entry.points.join('\n')) drift.push(`${entry.id}: duties`);
  return drift;
});
check(
  'the CV prints the timeline word for word, as the sheet’s copy states',
  cvMismatches.length === 0,
  cvMismatches.join(' | ') || 'no differences',
);
check(
  'the merged CV line is labelled and links back to both timeline anchors',
  cvMarkup.includes(esc(cvSection.labels.grouped)) &&
    cvExperience
      .flatMap((entry) => entry.grouped ?? [])
      .every((item) => cvMarkup.includes(`href="#engagement-${item.id}"`) && html.includes(`id="engagement-${item.id}"`)),
);
/* The aside beside the sheet is gone. It carried a three-row description of the file and the note
   that reconciled the page with the record, so both halves are pinned as absences, along with the
   definition list and the column that held them. The facts the first row printed survive under the
   download button, which is what the count below is for: it is the only place left that states the
   format, the length, the size and the date. */
expectCount(cvMarkup, 'the retired file-facts heading', 'About the file', 0);
expectCount(cvMarkup, 'the retired reconciliation note', 'word for word', 0);
expectCount(cvMarkup, 'definition rows in the CV section', '<dt', 0);
expectCount(cvMarkup, 'the retired second column', '17rem', 0);
expectCount(cvMarkup, 'the file facts row under the download', 'label-caps break-words text-muted', 1);
/* Derived from the data and the bytes on disk above, so the row cannot outlive the file it describes:
   a document that grows past one page has to say `2 pages`, not the `2 page` a hard-coded noun would
   print. */
check(
  `the file facts row reads "${cvFile.format} · ${cvFile.pages} ${cvFile.pages === 1 ? 'page' : 'pages'} · ${(cvFile.bytes / 1024).toFixed(0)} kB · ${cvFile.updated}"`,
  cvMarkup.includes(
    `${cvFile.format} · ${cvFile.pages} ${cvFile.pages === 1 ? 'page' : 'pages'} · ${(cvFile.bytes / 1024).toFixed(0)} kB · ${cvFile.updated}`,
  ),
);
check(
  'the aside copy left the data with the block, so no field sits unread',
  cvSection.details === undefined && cvSection.note === undefined && cvSection.labels.details === undefined,
);
/* Two retired titles belonged to the CV alone, and now belong to no copy anywhere: the download was
   replaced with the current document, which carries the timeline's wording rather than these. */
expectCount(html, 'the CV’s retired title for Chaindustry', esc('Community & Social Manager'), 0);
expectCount(html, 'the CV’s retired title for LAOS Network', 'Community Moderator', 0);
expectCount(cvMarkup, 'card panels in the CV section', 'panel', 0);
expectCount(cvMarkup, 'images in the CV sheet', '<img', 0);
check(
  `${count(cvMarkup, 'data-anim')} CV elements opt into the no-JS override`,
  count(cvMarkup, 'data-anim') >= 2,
);

/* ── Tools: one tier on the page, the ledger kept in the data ────────────── */
const toolsMarkup = /<section id="tools"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
check(`the Tools section renders (${toolsMarkup.length} chars)`, toolsMarkup.length > 0);
const ledgerItems = toolGroups.flatMap((group) => group.items);
/* The instrument tier is unmounted: what the work is made with, and the legend that said how each
   line could be checked, no longer render. The rows stay in tools.js as the account of which of
   those claims the site can evidence, so the pins below prove the block stayed off the page instead
   of quietly returning, and the two checks after them read the data those pins cannot see. */
expectCount(toolsMarkup, 'group headings inside the tools section', '<h3', 0);
expectCount(toolsMarkup, 'evidence legend rows inside the tools section', '<dt', 0);
check(
  'no ledger group title prints in the section',
  toolGroups.every((group) => !toolsMarkup.includes(esc(group.name))),
  toolGroups.filter((group) => toolsMarkup.includes(esc(group.name))).map((group) => group.name).join(' | '),
);
check(
  'no ledger row prints in the section either',
  ledgerItems.every((item) => !toolsMarkup.includes(esc(item.name))),
  ledgerItems.filter((item) => toolsMarkup.includes(esc(item.name))).map((item) => item.name).join(' | '),
);
check(
  'the “what the work is made with” heading no longer prints',
  !toolsMarkup.includes(esc(toolsLedger.instrumentsLead)),
);
check(
  'the “how each line is accounted for” line no longer prints',
  !toolsMarkup.includes(esc(toolsLedger.evidenceLead)),
);
check(
  'the platform tiles are all in the ledger’s name set, so nothing is listed twice under two spellings',
  tools.every((tool) => toolNames.includes(tool.name)) && ledgerItems.every((item) => toolNames.includes(item.name)),
);
check(
  'the kept ledger still covers exactly the tiers its legend defines',
  evidenceLegend.every((tier) => ledgerItems.some((item) => item.evidence === tier.id)) &&
    ledgerItems.every((item) => evidenceLegend.some((tier) => tier.id === item.evidence)),
);
check(
  'the kept ledger still separates the evidenced rows from the merely stated ones',
  ledgerItems.filter((item) => item.evidence === 'stated').length > 0 &&
    ledgerItems.filter((item) => item.evidence !== 'stated').length > 0,
);
expectCount(toolsMarkup, 'card panels outside the platform tiles', 'panel', tools.length);
// Every tile's `brand` has to resolve to an inlined glyph: BrandIcon returns null rather than a
// placeholder, so an unmatched one silently prints a bare name where the mark should be. The
// section draws no other svg, so one per tile is the whole account.
expectCount(toolsMarkup, 'glyphs drawn for the platform tiles', '<svg', tools.length);
// GitHub gave its tile to TikTok, and the CV row now spells the same name: the platform survives on
// the page only as the footer's social link, and inside the downloadable PDF, which still reads GitHub
// where the sheet reads TikTok.
expectCount(toolsMarkup, 'the platform tile GitHub gave up', 'GitHub', 0);
check(
  'the tile set lists TikTok in place of GitHub',
  tools.some((tool) => tool.name === 'TikTok' && tool.brand === 'tiktok') &&
    !tools.some((tool) => tool.name === 'GitHub'),
);
// The section's lede was deleted, so the heading answers on its rule alone. What the retired ledger
// promised — every row stating how it can be checked — is kept in the data file now, which is what
// the tier check above, the only one still reading `evidenceLegend`, is actually testing.
expectCount(toolsMarkup, 'lede paragraphs under the Tools heading', 'lede measure', 0);
// The platform lead was rewritten: it says what the platforms are used for now, and no longer
// promises that every tile is documented. That rule is still true — it just lives in the header of
// tools.js instead of in front of visitors, so it is asserted here rather than printed there.
check(
  'the platform lead prints above the tiles',
  toolsMarkup.includes(esc(toolsLedger.platformsLead)),
);
expectCount(toolsMarkup, 'the retired evidence promise inside the section', 'named on the CV', 0);
// The platform lead runs the full column now. The cap is named by its inner value rather than the
// whole class (Tailwind scans this file too), and it is scoped to the section because the retired
// case dossiers still carry the same width.
expectCount(toolsMarkup, 'the retired width cap on the platform lead', '62ch', 0);
expectCount(toolsMarkup, 'the balanced wrap on the platform lead', 'text-balance', 1);

/* ── Testimonials: preserved verbatim, and tied back to their evidence ──── */
const testimonialsMarkup = /<section id="testimonials"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
check(`the Testimonials section renders (${testimonialsMarkup.length} chars)`, testimonialsMarkup.length > 0);
expectCount(testimonialsMarkup, 'quotes set as blockquotes', '<blockquote', testimonials.length);
check(
  'not one word of any testimonial was changed',
  testimonials.every(
    (item) =>
      testimonialsMarkup.includes(escText(item.quote)) &&
      testimonialsMarkup.includes(esc(item.name)) &&
      testimonialsMarkup.includes(esc(item.role)),
  ),
  testimonials
    .filter((item) => !testimonialsMarkup.includes(escText(item.quote)))
    .map((item) => item.name)
    .join(', '),
);
check(
  'every quote is tied to an engagement the portfolio holds, and links to no dossier',
  testimonials.every(
    (item) => !item.project || (caseIds.includes(item.project) &&
      !testimonialsMarkup.includes(`href="#case-${item.project}"`)),
  ),
  testimonials.map((item) => item.project ?? '—').join(' '),
);
// The third quote and the line that framed the band were both deleted. The counts here are literal
// rather than derived from the array: bringing either back has to be done against these lines.
check('two quotes remain in the band', testimonials.length === 2, `${testimonials.length}`);
expectCount(testimonialsMarkup, 'quotes the section prints', '<blockquote', 2);
expectCount(testimonialsMarkup, 'the Dexari quote taken off the page', 'Dexari', 0);
expectCount(testimonialsMarkup, 'the retired line under the cards', 'in their own words', 0);
// The sentence under the heading was deleted too, so the band opens on the rule. Nothing in the
// suite read `testimonialsSection` before this — the lede was never pinned to print — so these
// two lines are what keeps the removal from silently reversing.
expectCount(testimonialsMarkup, 'the retired sentence under the heading', 'Unedited', 0);
expectCount(testimonialsMarkup, 'lede paragraphs under the Testimonials heading', 'lede measure', 0);
check(
  'the section copy carries no lede either, so bringing it back is a data edit',
  testimonialsSection.sub === undefined,
);
// The band is two equal columns now, one quote each, at one ramp. These pin the pair rather
// than the quote count: the old lead treatment (a card spanning the row, a wider ramp, a mark
// column) and a caption left drifting at its natural depth would both pass every check above.
expectCount(testimonialsMarkup, 'a quote spanning both columns', 'col-span', 0);
expectCount(testimonialsMarkup, 'the retired lead ramp inside the band', 'text-display-4', 0);
expectCount(
  testimonialsMarkup,
  'equal columns the pair sits on',
  'min-[768px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]',
  1,
);
expectCount(testimonialsMarkup, 'cards that stretch to their row', 'flex min-w-0 flex-col border-t', 2);
expectCount(
  testimonialsMarkup,
  'attributions pinned to the foot of their column',
  'mt-auto flex min-w-0 flex-wrap',
  2,
);
check(
  'the LAOS quote sits left of the Chaindustry one',
  testimonialsMarkup.indexOf('Alun Evans') < testimonialsMarkup.indexOf('Emmanuel Patrick') &&
    testimonialsMarkup.indexOf('Alun Evans') > 0,
);
expectCount(testimonialsMarkup, 'card panels in Testimonials', 'panel', 0);
expectCount(testimonialsMarkup, 'images in Testimonials', '<img', 0);
check(
  `${count(testimonialsMarkup, 'data-anim')} Testimonial elements opt into the no-JS override`,
  count(testimonialsMarkup, 'data-anim') >= testimonials.length,
);

/* ── Hire Me: the brief's own words, five real fields, one honest transport ──────
   This is the page's only form and the only place a visitor spends real time, so the copy is
   held to the brief word for word and the field set to the data. There is no server to
   interrogate — a mailto-only form is tested by calling the same functions the component calls,
   on every branch, below. */
const contactMarkup = /<section id="contact"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
check(`the Hire Me section renders (${contactMarkup.length} chars)`, contactMarkup.length > 0);
check(
  'the headline and the sentence under it are the brief\'s, verbatim',
  contactMarkup.includes(escText(contactSection.titleLead)) &&
    contactMarkup.includes(escText(contactSection.titleAccent)) &&
    contactMarkup.includes(escText(contactSection.sub)),
  `${contactSection.titleLead} ${contactSection.titleAccent}${contactSection.titleTail}`,
);
check(
  'the five field labels are the five the brief listed',
  formFields.map((field) => field.label).join('|') ===
    'Name|Email|Company or brand|Service required|Project description',
  formFields.map((field) => field.label).join('|'),
);
expectCount(contactMarkup, 'channel rows', 'data-channel="', contactChannels.length);
check(
  'email, WhatsApp, LinkedIn and X are all offered',
  ['email', 'whatsapp', 'linkedin', 'x'].every((id) => contactMarkup.includes(`data-channel="${id}"`)),
);
check(
  'a channel prints the address, not just a brand name',
  contactMarkup.includes(email) && contactMarkup.includes(phone),
);
/* The four rows used to close with a word saying what the click does, and the column used to open with
   an eyebrow counting them. Both are pinned off the page rather than left to be noticed: the rows are
   still links, so a re-added label would read as a second affordance pointing at the same href. */
['Compose', 'Open chat', 'View profile'].forEach((word) =>
  expectCount(html, `the retired channel word "${word}" on the page`, word, 0),
);
check(
  'no channel record carries an action word',
  contactChannels.every((channel) => channel.action === undefined),
  contactChannels.filter((channel) => channel.action !== undefined).map((channel) => channel.id).join(', '),
);
/* The keys those blocks were exported under. Deleted rather than left unread: an export nothing renders
   is a claim the suite can no longer see, so its absence is asserted next to the absence of its copy. */
const RETIRED_CONTACT_KEYS = ['channelsLead', 'channelsNote', 'whatTitle', 'whatNext'];
expectCount(html, 'the retired channels heading', 'Four ways in', 0);
check(
  'the deleted blocks left no unread export behind',
  RETIRED_CONTACT_KEYS.every((key) => !(key in contactSection)),
  `still exported: ${RETIRED_CONTACT_KEYS.filter((key) => key in contactSection).join(', ')}`,
);
check(
  'the section answers the two questions a client asks first',
  hireFacts.every((fact) => contactMarkup.includes(esc(fact.label)) && contactMarkup.includes(esc(fact.value))),
);
/* The note under the channel rows and the *What happens next* sequence went out on instruction. Each
   deleted sentence is pinned by fragment rather than read out of the data, because the data no longer
   holds it — and the structure they left behind is pinned as well: no list, and the form's own heading
   is the only one below the section heading, so the ledger is all that stands under the rows. */
expectCount(html, 'the retired note under the channel rows', 'Email keeps the whole brief', 0);
expectCount(html, 'the retired first step', 'the form writes it, you send it', 0);
expectCount(html, 'the retired second step', 'with questions or with a time to talk', 0);
expectCount(html, 'the retired third step', 'we agree scope, dates and a number', 0);
expectCount(html, 'the retired step heading', 'What happens next', 0);
expectCount(contactMarkup, 'lists left under the channel rows', '<ol', 0);
expectCount(contactMarkup, 'headings below the section heading', '<h3', 1);

/* The form as rendered, before anyone has typed. */
expectCount(contactMarkup, 'field controls', 'class="field', formFields.length);
expectCount(contactMarkup, 'field labels', '<label', formFields.length);
expectCount(contactMarkup, 'service options', '<option', serviceOptions.length + 1);
expectCount(contactMarkup, 'primary action in the section', 'btn-base', 1);
check(
  'the select offers all four disciplines, by their real names',
  serviceOptions.every((option) => contactMarkup.includes(`>${esc(option.label)}</option>`)),
  serviceOptions.filter((option) => !contactMarkup.includes(`>${esc(option.label)}</option>`)).map((o) => o.label).join(', '),
);
check(
  'the button, not a sentence under the heading, says what pressing it does',
  contactMarkup.includes(`${escText(contactSection.form.submit)}</button>`),
  contactSection.form.submit,
);
/* Three lines of form copy were deleted on instruction. Each is pinned by fragment — the data no longer
   holds the sentence, so nothing derived can prove it stayed off the page — and the keys go with them. */
const RETIRED_FORM_KEYS = ['intro', 'requiredLegend'];
expectCount(contactMarkup, 'the retired line under the form heading', 'It opens your mail app', 0);
expectCount(contactMarkup, 'the retired line counting the fields', 'All five are needed', 0);
expectCount(contactMarkup, 'the retired hint under the company field', 'there is no company yet', 0);
expectCount(contactMarkup, 'the retired email instruction', 'it is the only way to reply', 0);
/* The guidance under the select went in two steps: first its direction to the description two fields
   down, then the whole sentence. The sentence is counted absent from the rendered section, where a help
   paragraph would actually appear, and absent from the field, so the key cannot survive unread. */
expectCount(contactMarkup, 'the retired pointer away from the select', 'describe it below', 0);
expectCount(contactMarkup, 'the retired guidance under the select', 'Not sure which', 0);
expectCount(contactMarkup, 'the retired instruction to name the need', 'say what you need', 0);
check(
  'the service field carries no help line of its own',
  formFields[3].name === 'service' && formFields[3].help === undefined,
  JSON.stringify(formFields[3].help),
);
check(
  'the missing-address line is the wording that replaced it',
  formFields[1].errors.required === 'Please enter your email.',
  formFields[1].errors.required,
);
check(
  'the deleted form lines left no export behind',
  RETIRED_FORM_KEYS.every((key) => !(key in contactSection.form)),
  `still exported: ${RETIRED_FORM_KEYS.filter((key) => key in contactSection.form).join(', ')}`,
);
/* The page may promise a delivery it has not performed. The static render is the form at rest, so no
   claim of a send may appear in it whatever is wired. The reply time is stated in the hiring ledger
   beside the form — pinned there, not repeated inside the panel. */
check(
  'the form at rest never claims a message was sent',
  !/message (has been |was )?sent|has been sent|thanks for your|submission received/i.test(contactMarkup),
);
check(
  'the form still offers a way through without script',
  contactMarkup.includes('<noscript>') && contactMarkup.includes(`href="mailto:${email}"`),
);

/* ── What `Something else` does to the service box ───────────────────────────────────────────────
   The page renders the list: the hatch has not been chosen, so the section may carry neither a second
   control nor a label for one. The typeable box is rendered from the component the form uses, with an
   answer already typed — an assertion about the control, not about a copy of it. */
const { OtherService } = await server.ssrLoadModule('/src/components/sections/ContactForm.jsx');
const NOTE_TEXT = 'a launch campaign and the assets for it';
const noteMarkup = renderToStaticMarkup(
  React.createElement(OtherService, {
    controlId: 'brief-service',
    value: NOTE_TEXT,
    onChange: () => {},
    onBack: () => {},
  }),
);
check(`the typeable service box renders (${noteMarkup.length} chars)`, noteMarkup.length > 0);
check(
  'it is the service control itself — one text input under the service id, with no label of its own',
  noteMarkup.includes('type="text"') &&
    noteMarkup.includes('id="brief-service"') &&
    !noteMarkup.includes('<label') &&
    (noteMarkup.match(/<input/g) ?? []).length === 1,
  noteMarkup,
);
check('it carries what the visitor typed', noteMarkup.includes(`value="${NOTE_TEXT}"`), noteMarkup);
check(
  'its words come from the form copy, not from the component',
  noteMarkup.includes(escText(contactSection.form.otherNote.placeholder)),
);
check(
  'the second box and its label left nothing behind, in the copy or on the page',
  contactSection.form.otherNote.label === undefined &&
    !contactMarkup.includes('What you need') &&
    !contactMarkup.includes('brief-service-note'),
  JSON.stringify(Object.keys(contactSection.form.otherNote)),
);
check(
  'the note is an answer, not a sixth field',
  initialValues.serviceNote === '' && !formFields.some((field) => field.name === 'serviceNote'),
  `initial: ${JSON.stringify(initialValues.serviceNote)} · fields: ${formFields.map((f) => f.name).join(', ')}`,
);
/* Which mode the box is in is decided in the component, and a render of the closed form shows the list
   either way — so markup cannot prove the gate. The condition is read from the file that writes it:
   one place, gated on the hatch value alone, replacing the select rather than following it. */
const formSrc = readFileSync(path.join(root, 'src', 'components', 'sections', 'ContactForm.jsx'), 'utf8');
expectCount(formSrc, 'places the form swaps the service box for a typed one', '<OtherService', 1);
expectCount(formSrc, 'second labelled boxes the form still renders', '<ServiceNote', 0);
const serviceSwap =
  /field\.type === 'select' && values\.service === otherServiceValue \? \([\s\S]*?<OtherService[\s\S]*?controlId=\{controlId\}/.exec(
    formSrc,
  )?.[0] ?? '';
check(
  'the swap happens where the select stood, under the service control\'s own id',
  serviceSwap.length > 0 && serviceSwap.includes('controlId={controlId}'),
  `${serviceSwap.length} chars`,
);
check(
  'the typed box is not a required control anywhere',
  !noteMarkup.includes('required') && !formSrc.includes('<OtherService required'),
  noteMarkup,
);
check(
  'and it keeps one way back to the list, which clears the choice and not the words',
  /onBack=\{\(\) => setValues\(\(previous\) => \(\{ \.\.\.previous, service: '' \}\)\)\}/.test(formSrc) &&
    (noteMarkup.match(/<button/g) ?? []).length === 1,
  `${(noteMarkup.match(/<button/g) ?? []).length} controls`,
);

/* The rules themselves — the component renders them, so they must hold on their own. */
const EMPTY = validateAll(initialValues);
check(
  'an empty brief fails on all five fields',
  EMPTY.count === formFields.length && !EMPTY.ok,
  `${EMPTY.count}: ${EMPTY.failed.join(', ')}`,
);
check('focus goes to the first field rather than the summary', EMPTY.first === formFields[0].name);
check(
  'the failure summary counts what actually failed',
  failedSummary(EMPTY.count, contactSection.form.failed) === '5 fields need attention',
  failedSummary(EMPTY.count, contactSection.form.failed),
);
check(
  'one failure is worded as one',
  failedSummary(1, contactSection.form.failed) === '1 field needs attention',
);
check(
  'spaces are not an answer',
  validateAll({ ...initialValues, name: '   ' }).errors.name === formFields[0].errors.required,
);
check(
  'a half-written address is caught by format, not by presence',
  validateAll({ ...initialValues, email: 'ada at brand' }).errors.email === formFields[1].errors.format,
);
/* The description has no floor any more — however much a visitor writes is enough to compose. A
   bare "no error for short text" would also go green if the field lost its place in the form, so the
   rule's absence is asserted on the field itself alongside the outcome. */
const BRIEF_LENGTHS = ['a', 'Need help with Discord.', 'x'.repeat(40)];
check(
  'a brief of any length is accepted; the description keeps no minimum',
  formFields[4].name === 'message' &&
    formFields[4].min === undefined &&
    formFields[4].errors.short === undefined &&
    BRIEF_LENGTHS.every(
      (message) => validateAll({ ...initialValues, message }).errors.message === undefined,
    ),
  `min: ${String(formFields[4].min)} · short: ${String(formFields[4].errors.short)}`,
);
check(
  'a service the page does not offer is not accepted',
  Boolean(validateAll({ ...initialValues, service: 'community-management' }).errors.service),
);

const COMPLETE = {
  name: 'Ada Owner',
  email: 'ada@brand.com',
  company: 'Brand',
  service: 'community-comms',
  message: 'We run a Discord of about four thousand and need a weekly programme plus moderation cover.',
};
check('a complete brief passes', validateAll(COMPLETE).ok, JSON.stringify(validateAll(COMPLETE).errors));

const draft = draftFor(COMPLETE);
check('the draft is addressed to the inbox the page prints', draft.to === email);
check(
  'the subject names the discipline and the brand',
  draft.subject === 'Community & Communications — Brand',
  draft.subject,
);
check('the description leads, because that is what gets read', draft.body.startsWith(COMPLETE.message));
check(
  'the four short answers travel as a signature block',
  ['Name:', 'Email:', 'Company or brand:', 'Service required:'].every((line) => draft.body.includes(line)),
);

/* What the hatch does to the composed brief. `COMPLETE` is the base because the point is the
   difference between the two answers, not the wording of either. */
const HATCH = { ...COMPLETE, service: otherServiceValue, serviceNote: NOTE_TEXT };
const hatchDraft = draftFor(HATCH);
check(
  'the hatch answer is the words typed in the service box itself',
  hatchDraft.body.includes(`Service required: ${NOTE_TEXT}`) &&
    !hatchDraft.body.includes('Something else —'),
  hatchDraft.body,
);
check(
  'and the subject names what they typed instead of falling back to the general enquiry',
  hatchDraft.subject === `${NOTE_TEXT} — Brand`,
  hatchDraft.subject,
);
check(
  'a hatch with nothing typed under it sends no dangling dash',
  draftFor({ ...HATCH, serviceNote: '' }).body.includes('Service required: Something else\r\n'),
  draftFor({ ...HATCH, serviceNote: '' }).body,
);
check('spaces are not a note either', draftFor({ ...HATCH, serviceNote: '   ' }).body.includes('Service required: Something else\r\n'));
check(
  'a note left under a real discipline is dropped rather than sent as a contradiction',
  draftFor({ ...COMPLETE, serviceNote: NOTE_TEXT }).body === draft.body,
);
check(
  'the note is never required — the hatch may be answered by the brief alone',
  validateAll({ ...COMPLETE, service: otherServiceValue, serviceNote: '' }).ok,
  JSON.stringify(validateAll({ ...COMPLETE, service: otherServiceValue, serviceNote: '' }).errors),
);
check('and choosing it is still an answer the list supports', !validateAll({ ...COMPLETE, service: otherServiceValue }).errors.service);

const draftHref = mailtoFor(COMPLETE);
check(
  'the mailto carries the subject and the whole body',
  draftHref.startsWith(`mailto:${email}?subject=`) && draftHref.includes('&body='),
  draftHref.slice(0, 90),
);

/* Copy that would otherwise break out of the attribute or end the query early. */
const TRICKY = {
  ...COMPLETE,
  company: 'Salt & Light',
  message: 'We need A & B — 40% more reach, two threads a week, and moderation that holds up across Discord "and" X.',
};
const trickyHref = mailtoFor(TRICKY);
check(
  'an ampersand in the brief is escaped, never passed as a separator',
  (trickyHref.match(/&/g) ?? []).length === 1,
  trickyHref,
);
check('no quote or line break survives raw in the href', /^[^"'\r\n]*$/.test(trickyHref), trickyHref.slice(0, 90));

/* ── The second transport: a real post ───────────────────────────────────────────
   `formEndpointId` decides which half of the form runs, so both halves are pinned: what would leave
   the page, how a post behaves against a *fake* transport — never a live one, since every submission
   spends the owner's monthly allowance — and the gate that keeps the sent panel shut until an
   endpoint exists and answers yes. */
const briefPayload = payloadFor(COMPLETE);
check(
  'the post carries the five answers plus the subject and the honeypot, and nothing else',
  Object.keys(briefPayload).join(',') === '_subject,name,email,company,service,message,_gotcha' &&
    briefPayload.name === COMPLETE.name &&
    briefPayload.email === COMPLETE.email &&
    briefPayload.company === COMPLETE.company &&
    briefPayload.message === COMPLETE.message,
  Object.keys(briefPayload).join(', '),
);
check(
  'the post sets the subject the mail draft sets, so a brief reads alike either way',
  briefPayload._subject === draft.subject,
  briefPayload._subject,
);
check(
  'the discipline travels as its label, never as the option id',
  briefPayload.service === serviceOptions.find((option) => option.value === COMPLETE.service).label,
  briefPayload.service,
);
check('the honeypot leaves empty, because no human can see it', briefPayload._gotcha === '');
check(
  'the typed answer rides in the post as it rides in the draft',
  payloadFor(HATCH).service === NOTE_TEXT && payloadFor(HATCH)._subject === hatchDraft.subject,
  payloadFor(HATCH).service,
);
check(
  'a note left under a real discipline is dropped from the post too',
  payloadFor({ ...COMPLETE, serviceNote: NOTE_TEXT }).service === briefPayload.service,
);

const POSTED = [];
const acceptedPost = await postBrief(
  'https://formspree.io/f/testform',
  COMPLETE,
  async (href, init) => {
    POSTED.push({ href, init });
    return { ok: true, status: 200, json: async () => ({ ok: true }) };
  },
);
check('an accepted post is reported as sent', acceptedPost.ok === true, JSON.stringify(acceptedPost));
check(
  'the post is a multipart POST asking for a JSON answer, so the browser needs no preflight',
  POSTED.length === 1 &&
    POSTED[0].href === 'https://formspree.io/f/testform' &&
    POSTED[0].init.method === 'POST' &&
    POSTED[0].init.headers.Accept === 'application/json' &&
    POSTED[0].init.body instanceof FormData,
  POSTED.length ? `${POSTED[0].href} ${POSTED[0].init.method}` : 'nothing was posted',
);
check(
  'every answer arrives under its own field name',
  POSTED.length === 1 &&
    [...POSTED[0].init.body.keys()].join(',') === Object.keys(briefPayload).join(','),
  POSTED.length ? [...POSTED[0].init.body.keys()].join(', ') : 'nothing was posted',
);
check(
  'the values arrive intact, not escaped for a query',
  POSTED.length === 1 &&
    POSTED[0].init.body.get('message') === COMPLETE.message &&
    POSTED[0].init.body.get('email') === COMPLETE.email,
);
const refused = await postBrief('https://formspree.io/f/testform', COMPLETE, async () => ({
  ok: false,
  status: 400,
  json: async () => ({ ok: false, message: 'This form is not active.' }),
}));
check(
  'a refusal is reported as a failure carrying the service\'s reason',
  refused.ok === false && refused.message === 'This form is not active.',
  JSON.stringify(refused),
);
const softRefusal = await postBrief('https://formspree.io/f/testform', COMPLETE, async () => ({
  ok: true,
  status: 200,
  json: async () => ({ ok: false, message: 'Mailbox not confirmed yet.' }),
}));
check(
  'a 200 whose body says no is not reported as sent',
  softRefusal.ok === false && softRefusal.message === 'Mailbox not confirmed yet.',
  JSON.stringify(softRefusal),
);
const unreachable = await postBrief('https://formspree.io/f/testform', COMPLETE, async () => {
  throw new Error('Failed to fetch');
});
check(
  'a network failure throws nothing out of the form',
  unreachable.ok === false && unreachable.message === 'Failed to fetch',
  JSON.stringify(unreachable),
);
check(
  'the endpoint is either unwired or a well-formed form href',
  formEndpointId === ''
    ? formEndpointHref === ''
    : /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]{4,}$/.test(formEndpointHref),
  formEndpointHref || '(unwired)',
);
check(
  'the sent panel only opens past an endpoint check and an accepted post',
  formSrc.includes('if (!formEndpointId)') &&
    /setOutcome\('sending'\)/.test(formSrc) &&
    formSrc.includes('await sendBrief(values)') &&
    /if \(sent\.ok\)[\s\S]{0,80}setOutcome\('sent'\)/.test(formSrc),
);
/* The sent branch is one control. Everything else about a send — the to/subject receipt, the copy of
   the brief, the copy and re-open controls, the sentence explaining the reply time — either stayed on
   the draft side of the branch or left the panel with the heading taking its place. No static render
   reaches either state, so this is proved against the file. */
const sentBranch =
  /outcome === 'sent' && drafted \? \([\s\S]*?\) : outcome === 'drafted'/.exec(formSrc)?.[0] ?? '';
check(`the sent branch renders (${sentBranch.length} chars)`, sentBranch.length > 0);
check(
  'the sent branch is a single control, not a panel',
  (sentBranch.match(/<button/g) ?? []).length === 1 && /onClick=\{reset\}/.test(sentBranch),
  `${(sentBranch.match(/<button/g) ?? []).length} buttons`,
);
check(
  'the sent branch prints no heading of its own, no paragraph, no to/subject list, no copy of the brief',
  !sentBranch.includes('<p') &&
    !sentBranch.includes('<h3') &&
    !sentBranch.includes('<dl') &&
    !sentBranch.includes('copy.sent.title') &&
    !sentBranch.includes('drafted.body') &&
    !sentBranch.includes('copy.success.copy') &&
    !sentBranch.includes('previewLabel'),
);
check(
  'the confirmation replaces the panel heading instead of standing under it',
  /<h3[^>]*>\s*\{outcome === 'sent' \? copy\.sent\.title : copy\.heading\}/.test(formSrc) &&
    contactSection.form.sent.title === 'Sent',
  contactSection.form.sent.title,
);
check(
  'the retired sent receipt and reassurance line left no unread keys behind',
  contactSection.form.sent.body === undefined &&
    contactSection.form.sent.previewLabel === undefined,
  JSON.stringify(Object.keys(contactSection.form.sent)),
);
/* Run only while nothing is wired: with a real id in place this call would post a live brief. */
if (!formEndpointId) {
  const unwired = await sendBrief(COMPLETE);
  check(
    'with no endpoint wired, sendBrief posts nothing',
    unwired.ok === false && unwired.message.includes('No endpoint'),
    JSON.stringify(unwired),
  );
}

/* ── The footer: an index back into the page, not a second nav ──────────────── */
const footerMarkup = /<footer\b[\s\S]*?<\/footer>/.exec(html)?.[0] ?? '';
check(`the footer renders (${footerMarkup.length} chars)`, footerMarkup.length > 0);
check('the footer does not clone the header nav', !footerMarkup.includes('class="nav-link'));
check('the footer adds no primary action', !footerMarkup.includes('btn-base'));
expectCount(footerMarkup, 'social marks', 'transition-colors hover:text-accent', footerSocials.length);
/* Both of these went on instruction: the word that stood before the marks, and the Discord glyph that
   used to be fourth among them. The count above is derived from `footerSocials`, so it follows the list
   quietly — these are what prove the removals. Both are scoped to the footer, because Discord is still a
   platform tile in the Tools row and still a bar in the platform-proficiency ledger. */
expectCount(footerMarkup, 'the retired label before the social marks', 'Elsewhere', 0);
expectCount(footerMarkup, 'the retired Discord mark in the footer row', 'Discord', 0);
check(
  'the footer row carries five marks and names every one of them',
  footerSocials.length === 5 &&
    footerSocials.every((social) => footerMarkup.includes(`aria-label="${social.label}"`)),
  footerSocials.map((social) => social.label).join(', '),
);
check(
  'the retired label left no unread key behind',
  footer.social === undefined,
  JSON.stringify(Object.keys(footer)),
);
expectCount(footerMarkup, 'link columns', '<nav aria-label=', 4);
check(
  'the colophon opens on the name and the role',
  footerMarkup.includes(`${escText(site.name)} · ${escText(site.role)}`),
  `${site.name} · ${site.role}`,
);
/* The standfirst that used to explain the work under that line is gone — key, element and sentence.
   Counted absent from the rendered footer, which is the only place it ever appeared. */
expectCount(footerMarkup, 'the retired colophon standfirst', 'planned, posted, moderated', 0);
check(
  'the colophon carries four titled columns',
  Object.values(footer.columns).every((title) => footerMarkup.includes(`>${title}</h3>`)),
  Object.values(footer.columns).filter((title) => !footerMarkup.includes(`>${title}</h3>`)).join(', '),
);
check('the colophon carries the route into the form', footerMarkup.includes(escText(footer.cta)));
check('and the way back to the top', footerMarkup.includes(escText(footer.backToTop)));
check(
  'the footer reaches every section the nav and the page list carry',
  [...navLinks, ...pageSections].every(
    (link) => footerMarkup.includes(`href="${link.href}"`) && html.includes(`id="${link.id}"`),
  ),
);
// The download joined the fixed header only, and the section it used to sit beside is off the page: the
// footer's "On this page" column dropped its `#cv` entry with it, and must not grow the file as a
// destination of its own either.
expectCount(footerMarkup, 'the file route in the footer columns', `href="${cvUrl}"`, 0);
check(
  'the four disciplines deep-link into the Services index',
  serviceGroups.every(
    (group) =>
      footerMarkup.includes(`href="#service-${group.id}"`) && html.includes(`id="service-${group.id}"`),
  ),
);
check(
  'the four channels are repeated where the page ends',
  contactChannels.every((channel) => footerMarkup.includes(`href="${channel.href}"`)),
);
const footerAnchors = [...new Set([...footerMarkup.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]))];
const missingTargets = footerAnchors.filter((id) => !html.includes(`id="${id}"`));
check(
  `every footer anchor resolves to a real id (${missingTargets.join(', ')})`,
  missingTargets.length === 0,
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
/* The identity is written once in `site` and seven times by hand in the shell: the tab title, the
   description, both share cards' titles and both their descriptions, and the note a browser without
   script reads instead of the page. None of it is rendered, so nothing but this keeps the seven from
   drifting away from the data — which is what a rename would do. */
expectCount(shell, 'the retired title in the document shell', 'Community Manager', 0);
check(
  'the shell titles the page the way the data does, in the tab and in both share cards',
  shell.includes(`<title>${site.title}</title>`) &&
    shell.includes(`property="og:title" content="${site.title}"`) &&
    shell.includes(`name="twitter:title" content="${site.title}"`),
  site.title,
);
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
  `portal shim applied to all three overlays (${[...shimmed].join(', ')})`,
  shimmed.size === 3,
);
check('lightbox caption comes from alt text', lb(0).includes(lightboxItems[0].alt));

/* ── The project spread (Work detail view) ────────────────────── */
const { default: ProjectDetail } = await server.ssrLoadModule('/src/components/portfolio/ProjectDetail.jsx');
const detail = (project) =>
  renderToStaticMarkup(
    React.createElement(ProjectDetail, {
      project,
      onClose: noop,
      onStep: noop,
      onZoom: noop,
      onOpenArchive: noop,
    }),
  );

check(
  'every project opens a spread',
  projects.every((project) => detail(project).includes('aria-modal="true"')),
);
// The head of the spread is one line: the project's name, set as a name rather than as a
// label. The industry line lives on the tile and in the case study, not in the bar.
check(
  'no spread head repeats the tile\'s industry line',
  projects.every((project) => !detail(project).includes(esc(project.short))),
);
check(
  'every spread heads itself with the mark, or with the name where no mark exists',
  projects.every((project) =>
    project.logo
      ? detail(project).includes(`src="${project.logo}"`)
      : detail(project).includes('display block truncate text-display-5 text-on-dark'),
  ),
);
check(
  'no spread head still prints its position in the index',
  projects.every((project) => !detail(project).includes('index-numeral text-[1.15rem]')),
);
// An engagement exported as no files has no output column: the dossier then runs the width of
// the page as one flow, and the mark shows once — in the head.
const bareMark = projects.filter((project) => !project.media.some(Boolean));
check(
  `the ${bareMark.length} engagements without files are marked once and run one column`,
  bareMark.length > 0 &&
    bareMark.every((project) => {
      const spread = detail(project);
      return (
        // No files and no mark would leave a head with nothing in it, so the record carries one.
        Boolean(project.logo) &&
        spread.split(`src="${project.logo}"`).length === 2 &&
        !spread.includes('min-[992px]:grid-cols-[minmax(0,1.05fr)') &&
        // Neither the dossier split nor a second narrow column. Needle truncated: Tailwind
        // scans this file, and the complete class would compile a rule nothing uses.
        !spread.includes('min-[992px]:grid-cols-[minmax(0,1fr)') &&
        spread.includes('tick-item max-w-none') &&
        !spread.includes('run inside the channels') &&
        !spread.includes('bg-surface')
      );
    }),
);
check(
  'the dossier is one page-wide flow: the name, then responsibilities, then what shipped',
  bareMark.every((project) => {
    const spread = detail(project);
    const name = spread.indexOf(`<h3 id="project-${project.id}-title"`);
    const responsible = spread.indexOf(esc(portfolioLabels.responsibilities));
    const shipped = spread.indexOf(esc(portfolioLabels.deliverables));
    return name > -1 && responsible > name && shipped > responsible;
  }),
);
check(
  'a spread with output still sets it beside the dossier',
  projects
    .filter((project) => project.media.some(Boolean))
    .every((project) => {
      const spread = detail(project);
      return (
        spread.includes('min-[992px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]') &&
        !spread.includes('min-[992px]:grid-cols-[minmax(0,1fr)')
      );
    }),
);
// A record may state the remit as a line under the name. Only records that state one print one,
// and it sits between the name and the summary it expands on.
check(
  'the remit line renders only where a record states one, under the name',
  projects.every((project) => {
    const spread = detail(project);
    const line = spread.indexOf('mt-[0.7rem] text-body-sm text-on-dark');
    if (!project.scope) return line === -1;
    const at = spread.indexOf(esc(project.scope));
    return at > -1 && line > -1 && line < at && at < spread.indexOf(esc(project.summary));
  }),
);
check(
  'the counted deliverables are counted from the manifest, not typed',
  (() => {
    const laosRecord = projects.find((project) => project.id === 'laos-network');
    const counts = laosRecord.deliverables
      .filter((line) => /^\d+/.test(line))
      .map((line) => line.match(/^\d+/)[0]);
    const filed = ['laos-designs', 'laos-memes'].map(
      (id) => String(archives.find((archive) => archive.id === id).count),
    );
    return counts.length === 2 && counts.join('/') === filed.join('/');
  })(),
);
// Where a spread shows files, the words about them sit under them — the quote and the count of
// pieces both belong to the output column. Where it shows none, the quote closes the dossier.
check(
  'a quoted client sits under the files where there are files, after the dossier where there are none',
  projects.every((project) => {
    const spread = detail(project);
    const at = spread.indexOf('<blockquote');
    if (at === -1) return true;
    const name = spread.indexOf(`<h3 id="project-${project.id}-title"`);
    return project.media.some(Boolean) ? at < name : at > name;
  }),
);
check(
  'the count of further pieces sits with the strip it counts',
  projects
    .filter((project) => project.media.filter(Boolean).length > 1)
    .every((project) => {
      const spread = detail(project);
      const note = spread.indexOf('filed from this project');
      return note > -1 && note < spread.indexOf(`<h3 id="project-${project.id}-title"`);
    }),
);

const laos = projects.find((project) => project.id === 'laos-network');
const laosSpread = detail(laos);
check('the spread is a dark surface, not a restyled card', laosSpread.includes('data-surface="dark"'));
check(
  'the spread is named by the heading it owns',
  laosSpread.includes(`aria-labelledby="project-${laos.id}-title"`) &&
    laosSpread.includes(`<h3 id="project-${laos.id}-title"`),
);
check(
  'the dossier states role, period and platforms',
  [
    portfolioLabels.role,
    portfolioLabels.period,
    portfolioLabels.platforms,
    laos.role,
    laos.period,
    laos.platforms,
  ].every((text) => laosSpread.includes(esc(text))),
);
check(
  'responsibilities and deliverables print in full',
  [...laos.responsibilities, ...laos.deliverables].every((line) => laosSpread.includes(esc(line))) &&
    laosSpread.includes(esc(portfolioLabels.responsibilities)) &&
    laosSpread.includes(esc(portfolioLabels.deliverables)),
);
check(
  'the results LAOS files in its dossier still print there, as numerals with their labels',
  laos.results.every((result) => casesMarkup.includes(esc(result.num)) && casesMarkup.includes(esc(result.label))) &&
    !laosSpread.includes(esc(portfolioLabels.results)),
);
// Stated impact is optional per record: the engagements that carry it print the block in full,
// and the ones that do not must not grow one to match their neighbours.
const withImpact = projects.filter((project) => project.impact?.length);
check(
  `the ${withImpact.length} engagement(s) with stated impact print every line of it`,
  withImpact.every((project) => {
    const spread = detail(project);
    return (
      spread.includes(esc(portfolioLabels.impact)) &&
      project.impact.every((line) => spread.includes(esc(line)))
    );
  }),
);
check(
  'no other spread claims an impact it was never given',
  projects
    .filter((project) => !project.impact?.length)
    .every((project) => !detail(project).includes(esc(portfolioLabels.impact))),
);
check(
  'the lead plate is the full derivative and the strip points at the shared lightbox',
  laosSpread.includes(laos.media[0].full) && laosSpread.includes('View full size:'),
);
check(
  'the animated piece is labelled as motion inside the spread',
  laosSpread.includes(portfolioLabels.motion) &&
    laosSpread.includes(laos.media.find((item) => item.kind === 'motion').src),
);
// The six archive plates are off the page, but their names are not lost: projects.js builds
// its media out of `contentCards` first, so a plate's caption prints as the lead figure's
// label and its alt as a thumbnail's accessible name, in the spread that files the file.
check(
  `all ${contentCards.length} retired plates still speak from the spread that files them`,
  contentCards.every((card) => {
    const owner = projects.find((project) => project.media.some((item) => item?.slug === card.slug));
    if (!owner) return false;
    const spread = detail(owner);
    return owner.media[0]?.slug === card.slug
      ? spread.includes(esc(card.caption))
      : spread.includes(esc(card.alt));
  }),
  contentCards.map((card) => card.tag).join(' '),
);
check(
  'a case study hands off to the galleries it belongs to',
  laos.archives.every((id) => laosSpread.includes(esc(galleries.find((g) => g.id === id).trigger))) &&
    laosSpread.includes(portfolioLabels.archive),
);
check('the client who praised the work is quoted once', count(laosSpread, '<blockquote') === 1);
check(
  'stepping and closing are offered as labelled controls',
  ['aria-label="Previous project"', 'aria-label="Next project"', `aria-label="${portfolioLabels.close}"`].every(
    (label) => laosSpread.includes(label),
  ),
);
const spreadImgs = [...laosSpread.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
check(
  `${spreadImgs.length} images in the spread, every one described and sized`,
  spreadImgs.length > 1 &&
    spreadImgs.every(
      (tag) => /\balt="[^"]*"/.test(tag) && /\bwidth="\d+"/.test(tag) && /\bheight="\d+"/.test(tag),
    ),
);
check(
  'a spread mounts no gallery thumbs of its own',
  !laosSpread.includes('Enlarge:'),
);
check(
  'nothing unresolved reaches a spread',
  ['undefined', 'NaN', '[object Object]'].every((bad) => !laosSpread.includes(bad)),
);

const dinari = projects.find((project) => project.id === 'dinari');
const dinariSpread = detail(dinari);
check(
  'a project with no exported files shows its own mark, not another client\'s design',
  dinariSpread.includes(dinari.logo) && !dinariSpread.includes('/media/'),
);
check(
  'the unmeasured projects say so instead of showing a figure',
  projects
    .filter((project) => project.results.length === 0)
    .every((project) => detail(project).includes('no number is claimed here')),
);
// A record may file its figures in the written case study alone. Its spread then prints neither the
// metric block nor the sentence saying no number exists — the numbers exist, somewhere else.
const caseStudyOnly = projects.filter(
  (project) => project.results.length && project.resultsInFile === false,
);
check(
  `the ${caseStudyOnly.length} record(s) with case-study figures hide both blocks in the spread`,
  caseStudyOnly.every((project) => {
    const spread = detail(project);
    return (
      !spread.includes(esc(portfolioLabels.results)) &&
      !spread.includes('no number is claimed here') &&
      !spread.includes('display text-metric-sm text-accent') &&
      // The figures as their own text node, not anywhere in the prose: a `Growth Strategy` chip or
      // an `OG Member` role says the same word as a metric caption without being one.
      project.results.every(
        (result) =>
          !spread.includes(`>${esc(result.num)}<`) && !spread.includes(`>${esc(result.label)}<`),
      )
    );
  }),
  caseStudyOnly
    .filter((project) => {
      const spread = detail(project);
      return (
        spread.includes(esc(portfolioLabels.results)) ||
        spread.includes('no number is claimed here') ||
        spread.includes('display text-metric-sm text-accent') ||
        project.results.some(
          (result) =>
            spread.includes(`>${esc(result.num)}<`) || spread.includes(`>${esc(result.label)}<`),
        )
      );
    })
    .map((project) => project.id)
    .join(' '),
);
check(
  'and those figures still match the dossier they were filed in',
  caseStudyOnly
    .filter((project) => caseIds.includes(project.id))
    .every((project) => {
      const item = cases.find((entry) => entry.id === project.id);
      return (
        Boolean(item) &&
        item.results.map((result) => result.num).join('/') ===
          project.results.map((result) => result.num).join('/')
      );
    }),
);
// Every one of them, in fact: the case section was deleted from the page, so a record that hides its
// trio in the spread now keeps those figures in the corpus alone. Pinned as a count and as a list of
// ids, because a seventh record growing the flag and a remounted section both change what a visitor
// can read — and neither should happen unnoticed.
const offPage = caseStudyOnly;
const OFF_PAGE_IDS = ['chaindustry', 'dexari', 'dinari', 'laskill', 'laos-network', 'stafi'];
check(
  `the ${offPage.length} records with case-study figures keep them off the page entirely`,
  offPage.length === OFF_PAGE_IDS.length &&
    offPage.map((project) => project.id).sort().join(' ') === OFF_PAGE_IDS.slice().sort().join(' ') &&
    offPage.every((project) => {
      const spread = detail(project);
      return project.results.every(
        (result) =>
          !spread.includes(`>${esc(result.num)}<`) && !spread.includes(`>${esc(result.label)}<`),
      );
    }) &&
    !html.includes('<section id="cases"'),
  offPage.map((project) => project.id).join(' '),
);
check(
  'and every record that files its figures prints them under the results label',
  projects
    .filter((project) => project.results.length && project.resultsInFile !== false)
    .every((project) => {
      const spread = detail(project);
      return (
        spread.includes(esc(portfolioLabels.results)) &&
        project.results.every((result) => spread.includes(esc(result.num)))
      );
    }),
);
check(
  'a caveat about the figures prints only under figures the spread actually shows',
  projects.every((project) => {
    const shown = project.results.length && project.resultsInFile !== false;
    const spread = detail(project);
    if (!project.resultsNote || !shown) {
      return !spread.includes('mt-[0.9rem] text-small text-muted');
    }
    const heading = spread.indexOf(esc(portfolioLabels.results));
    const under = Math.max(...project.results.map((r) => spread.indexOf(esc(r.num))));
    return heading !== -1 && under !== -1 && spread.indexOf(esc(project.resultsNote)) > under;
  }),
);
// A client's words reach a spread through testimonials.js, matched on the name in their
// attribution; `quoteInFile: false` files them in the band alone without editing them.
check(
  'a quote prints in a spread only where a client spoke for it and the record did not file it away',
  projects.every((project) => {
    const spoke = testimonials.some((item) => item.role.includes(project.name));
    return (
      detail(project).includes('<blockquote') === (spoke && project.quoteInFile !== false)
    );
  }) &&
    projects
      .filter((project) => project.quoteInFile === false)
      .map((project) => project.id)
      .join() === 'dexari',
);

/* ── The filters really filter ─────────────────────────────────────
   `filtered`, defined with the portfolio checks above, renders the unmounted section at each filter
   value, because a portfolio whose chips only change their own colour would pass every count above. */

check(
  'unfiltered shows every project, filtered shows only its own',
  categories.every((category) => {
    const markup = filtered(category.id);
    const tiles = count(markup, 'data-project="');
    const shown = projects.filter((project) => !project.categories.includes(category.id));
    return (
      tiles === countFor(category.id) &&
      projectsIn(category.id).every((project) => markup.includes(`data-project="${project.id}"`)) &&
      (tiles === projects.length || shown.every((project) => !markup.includes(`data-project="${project.id}"`)))
    );
  }) && count(filtered(null), 'data-project="') === projects.length,
);
check(
  'exactly one chip reads as pressed at a time',
  [null, ...categories.map((category) => category.id)].every(
    (filter) => count(filtered(filter), 'aria-pressed="true"') === 1,
  ),
);
check(
  'a discipline with no case study explains itself instead of showing an empty grid',
  uncatalogued.every((category) => {
    const markup = filtered(category.id);
    return (
      count(markup, 'data-project="') === 0 &&
      markup.includes(esc(portfolioSection.uncataloguedBody)) &&
      markup.includes(esc(portfolioLabels.uncatalogued)) &&
      markup.includes(esc(category.name)) &&
      markup.includes('href="#contact"')
    );
  }),
);
check(
  'the video discipline has exactly one real motion piece',
  countFor('video') === 1 && count(filtered('video'), 'Motion') === 1,
);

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

  // Built CSS: the editorial design system must survive the Tailwind compile, and
  // the legacy breakpoint set must still be represented.
  const css = readdirSync(path.join(dist, 'assets'))
    .filter((name) => name.endsWith('.css'))
    .map((name) => readFileSync(path.join(dist, 'assets', name), 'utf8'))
    .join('');
  check('one stylesheet is emitted', css.length > 0);

  /* ── Design system: palette ─────────────────────────────────────────
     The six reference swatches plus the derived steps the six cannot express.
     Lightning CSS shortens #ffffff to #fff, so these are compiled spellings. */
  const PALETTE = {
    ivory: '#f4f0e9', // soft ivory — the page
    paper: '#fff', // raised white — cards, logo tiles
    band: '#eae3d9', // deeper ivory — tonal bands
    sand: '#d5c6b9', // muted beige — rules, emphasis on dark
    taupe: '#a9a5a3', // warm grey — secondary on dark
    umber: '#6e5c4e', // mid brown — the accent tone
    cocoa: '#39322f', // deep brown — solid actions, dark bands
    espresso: '#221e1c', // near-black brown — overlays
    ink: '#292725', // dark text
    muted: '#6b635c', // secondary copy
    brass: '#7f6440', // ratings
  };
  Object.entries(PALETTE).forEach(([name, value]) => {
    check(`token --color-${name}: ${value}`, css.includes(`--color-${name}:${value}`));
  });

  // Components bind to roles, never to swatches: each role must resolve.
  const ROLES = {
    page: 'var(--color-ivory)',
    'on-dark': 'var(--color-ivory)',
    accent: 'var(--color-umber)',
    solid: 'var(--color-cocoa)',
  };
  Object.entries(ROLES).forEach(([name, value]) => {
    check(`role --color-${name} → ${value}`, css.includes(`--color-${name}:${value}`));
  });

  // The old neon palette must be gone from the build, not merely unused.
  [
    '#4f8bff', '#00e5a0', '#ff4fa3', '#a78bfa', '#64748b',
    '#05080f', '#0a0e1a', '#0f1524', '#f0f4ff', '#c084fc',
  ].forEach((hex) => {
    check(`no neon ${hex} in the built CSS`, !css.toLowerCase().includes(hex));
  });

  /* ── Contrast, measured from the compiled tokens ─────────────────────
     Resolves role → swatch (and the 3-digit shorthand Lightning CSS emits)
     before running the WCAG 1.4.3 relative-luminance formula. */
  const rawToken = (name) => {
    // The first hit is always the `:root` declaration; any later one belongs to a
    // `@supports`/`[data-surface]` override, which is not the base token.
    const m = css.match(new RegExp(`--color-${name}:([^;]+)`));
    return m ? m[1].trim() : null;
  };
  const hexOf = (name, depth = 0) => {
    if (depth > 4) return null;
    const value = rawToken(name);
    if (!value) return null;
    if (value.startsWith('#')) {
      const h = value.slice(1);
      if (h.length === 3) return h.split('').map((c) => c + c).join('');
      return h.length === 6 ? h : null; // alpha-bearing tokens are not text colours
    }
    const ref = value.match(/^var\(--color-([\w-]+)\)$/);
    return ref ? hexOf(ref[1], depth + 1) : null;
  };
  const luminance = (hex) => {
    const [r, g, b] = [0, 2, 4]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (fg, bg) => {
    const [a, b] = [luminance(fg), luminance(bg)];
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  };
  const RATIO = [
    ['body copy on the page', 'ink', 'page', 7],
    ['secondary copy on the page', 'muted', 'page', 4.5],
    ['secondary copy on a band', 'muted', 'band', 4.5],
    ['emphasis / links on the page', 'accent', 'page', 4.5],
    ['card title on paper', 'ink', 'paper', 7],
    ['primary action label', 'on-dark', 'solid', 4.5],
    ['dark band headline', 'on-dark', 'solid', 4.5],
    ['dark band emphasis (sand)', 'sand', 'solid', 4.5],
    ['dark band secondary (taupe)', 'taupe', 'solid', 4.5],
    ['overlay caption (sand on espresso)', 'sand', 'espresso', 4.5],
    ['rating stars on a card', 'brass', 'paper', 4.5],
    // The hero rail's download chip: a cocoa label on the ivory fill, and on the sand it warms to.
    ['rail download label on its chip', 'solid', 'page', 4.5],
    ['rail download label on its hovered chip', 'solid', 'sand', 4.5],
  ];
  RATIO.forEach(([label, fg, bg, min]) => {
    const [f, b] = [hexOf(fg), hexOf(bg)];
    if (!f || !b) {
      check(`contrast ${label}: tokens resolvable`, false, `${fg}=${f} ${bg}=${b}`);
      return;
    }
    const ratio = contrast(f, b);
    check(`${label} ≥ ${min}:1 (${ratio.toFixed(2)}:1)`, ratio >= min);
  });
  // `faint` is documented as placeholder text only — the large-text floor.
  const faintHex = hexOf('faint');
  const pageHex = hexOf('page');
  check('--color-faint and --color-page resolve to hex', Boolean(faintHex && pageHex), `${faintHex} / ${pageHex}`);
  const faintRatio = faintHex && pageHex ? contrast(faintHex, pageHex) : 0;
  check(`--color-faint stays above 3:1 (${faintRatio.toFixed(2)}:1)`, faintRatio >= 3);

  /* ── Typography ──────────────────────────────────────────────────── */
  check('--font-display is the high-contrast serif', /--font-display:[^;]*Playfair Display Variable/.test(css));
  check('--font-sans is DM Sans', /--font-sans:[^;]*DM Sans Variable/.test(css));
  check('--font-display keeps a serif fallback', /--font-display:[^;]*Georgia/.test(css));
  /* The hero ceiling is derived, not decorative: 4.15rem × the widest headline
     line (~11.03em) is 733px, inside the 50rem column the headline is allowed.
     If the copy grows again, both this number and `--text-hero` move together. */
  check(
    'the hero ramp is still sized to its widest line',
    /--text-hero:clamp\([^,]+,[^,]+,\s*4\.15rem\)/.test(css),
  );
  [
    '--text-hero', '--text-display-1', '--text-display-2', '--text-display-3', '--text-display-4',
    '--text-display-5', '--text-title', '--text-lede', '--text-body', '--text-small',
    '--text-metric', '--text-eyebrow', '--text-nav', '--text-label', '--text-label-xs',
  ].forEach((name) => check(`type ramp ${name} survives`, css.includes(`${name}:`)));
  check('the eyebrow ramp carries editorial tracking', /--text-eyebrow--letter-spacing:\.3em/.test(css));
  const fonts = readdirSync(path.join(dist, 'assets')).filter((name) => name.endsWith('.woff2'));
  check('Playfair Display ships woff2', fonts.some((name) => name.startsWith('playfair-display')));
  check('Playfair Display ships an italic', fonts.some((name) => name.includes('playfair') && name.includes('italic')));
  check('DM Sans ships woff2', fonts.some((name) => name.startsWith('dm-sans')));
  check('no webfont CDN request in the CSS', !css.includes('fonts.googleapis'));

  /* ── Rhythm, radius, elevation ───────────────────────────────────── */
  ['--gutter', '--pad-block', '--nav-h', '--measure', '--measure-hero', '--flow-section', '--container-shell', '--container-wide', '--container-mid', '--si-top', '--si-bottom', '--si-left', '--si-right'].forEach(
    (name) => check(`layout var ${name} is defined`, css.includes(`${name}:`)),
  );
  // Rule 5: barely a corner. Only pills are round, because they are circles.
  ['card', 'tile', 'field'].forEach((name) => {
    const m = css.match(new RegExp(`--radius-${name}:([0-9.]+)px`));
    check(`radius ${name} is editorial (${m ? m[1] : 'missing'}px ≤ 6px)`, Boolean(m) && Number(m[1]) <= 6);
  });
  check('--radius-pill is a circle', css.includes('--radius-pill:999px'));
  check('one signature easing curve', /--ease-editorial:cubic-bezier\(\.22,\s*1,\s*\.36,\s*1\)/.test(css));

  /* ── Compiled primitives ─────────────────────────────────────────── */
  [
    'section-pad', 'section-flow', 'measure', 'measure-hero', 'panel', 'lift', 'frame', 'photo-scrim',
    'display', 'eyebrow', 'label-caps', 'lede', 'lede-hero', 'body-copy', 'hairline', 'btn-base',
    'btn-solid', 'btn-outline', 'btn-invert', 'btn-ghost', 'icon-btn', 'field', 'hero-shell', 'lb-frame',
    'index-numeral', 'plate', 'tick-item', 'chip', 'shot-frame', 'field-invalid',
  ].forEach((name) => check(`utility .${name} compiles`, new RegExp(`\\.${name}\\{`).test(css)));
  // Dark surfaces remap the roles once, instead of every component restyling itself.
  check(
    'data-surface="dark" remaps the colour roles',
    /\[data-surface=dark\]\{--color-accent:var\(--color-sand\)/.test(css),
  );

  // The dark-surface remap replaces what would otherwise be a colour class on every
  // child of a dark section: five surfaces opt in (the hero and the impact band,
  // plus the three overlays), and nothing else may.
  const srcFiles = [];
  const walkSrc = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkSrc(full);
      else if (/\.(jsx|js)$/.test(entry.name)) srcFiles.push(full);
    }
  };
  walkSrc(path.join(root, 'src'));
  // A surface is *declared* by a JSX attribute. CursorLayer reads the same attribute
  // through `closest()` to recolour the cursor, which is a reader, not a sixth surface.
  const darkFiles = srcFiles.filter((file) => /[\s{]data-surface="dark"[\s/>]/.test(readFileSync(file, 'utf8')));
  check(
    `dark surfaces declared (${darkFiles.map((f) => path.basename(f)).join(', ')})`,
    darkFiles.length === 5,
  );
  // Rule 8 + the token contract: components reference roles, never raw colour.
  const offenders = srcFiles
    .filter((file) => file.includes(`${path.sep}components${path.sep}`) || file.endsWith(`${path.sep}App.jsx`))
    .filter((file) => /#[0-9a-fA-F]{3,8}\b|rgba?\(|\bhsl\(/.test(readFileSync(file, 'utf8')));
  check(
    `no colour literals in components${offenders.length ? ` — ${offenders.map((f) => path.basename(f)).join(', ')}` : ''}`,
    offenders.length === 0,
  );
  // `--color-faint` is 3.6:1 and belongs to `input::placeholder` alone, so no rendered
  // copy may be set in it. Anything a reader has to decode gets a tone that passes AA.
  const faintUsers = srcFiles
    .filter((file) => readFileSync(file, 'utf8').includes('text-faint'))
    .map((file) => path.basename(file));
  check(
    `no component sets copy in --color-faint${faintUsers.length ? ` — ${faintUsers.join(', ')}` : ''}`,
    faintUsers.length === 0,
  );

  /* ── The animation system ────────────────────────────────────────────────
     One vocabulary (src/utils/motion.js), one reveal component (ui/Enter), one
     reduced-motion answer for each half of the system. These hold the line that the
     rebuild drew: before it the page carried three parallel mechanisms — a CSS
     `.reveal` on a shared observer, a Framer `Enter`, and a hero that timed itself —
     and a fourth mechanism is still one too many.
     -------------------------------------------------------------------- */
  const readSrc = (rel) => readFileSync(path.join(root, 'src', ...rel.split('/')), 'utf8');
  const motionSrc = readSrc('utils/motion.js');
  const enterSrc = readSrc('components/ui/Enter.jsx');
  const heroSrc = readSrc('components/sections/Hero.jsx');
  const navSrc = readSrc('components/layout/Navbar.jsx');
  const buttonSrc = readSrc('components/ui/Button.jsx');
  const appSrc = readSrc('App.jsx');
  const cursorSrc = readSrc('components/fx/CursorLayer.jsx');
  const parallaxSrc = readSrc('hooks/useParallax.js');
  const styleSrc = {
    motion: readSrc('styles/motion.css'),
    chrome: readSrc('styles/chrome.css'),
    utilities: readSrc('styles/utilities.css'),
    tokens: readSrc('styles/tokens.css'),
  };
  const bodies = srcFiles.map((file) => [file, readFileSync(file, 'utf8')]);
  const namedBy = (test) => bodies.filter(test).map(([file]) => path.basename(file));
  const mentions = (needle) => namedBy(([, text]) => text.includes(needle));

  // The old mechanism is deleted, not merely unused.
  check(
    `no second reveal system survives${mentions('useReveal').length ? ` — ${mentions('useReveal').join(', ')}` : ''}`,
    mentions('useReveal').length === 0 && mentions('ui/Reveal').length === 0,
  );
  check('the CSS .reveal rules are gone', !/\.reveal\b/.test(styleSrc.motion));
  check(
    'Enter, EnterGroup and EnterItem are the whole reveal API',
    ['export function Enter(', 'export function EnterGroup(', 'export function EnterItem('].every((needle) => enterSrc.includes(needle)),
  );

  // One curve, one duration set, spelled nowhere else in the tree.
  check('EASE is declared once, in utils/motion', (motionSrc.match(/export const EASE = /g) || []).length === 1);
  check(
    `no file spells its own bezier${mentions('ease: [').length ? ` — ${mentions('ease: [').join(', ')}` : ''}`,
    mentions('ease: [').length === 0,
  );
  const literalDuration = namedBy(([, text]) => /duration:\s*[\d.]/.test(text));
  check(
    `no transition names a duration literal${literalDuration.length ? ` — ${literalDuration.join(', ')}` : ''}`,
    literalDuration.length === 0,
  );
  const uncurved = namedBy(([, text]) =>
    text.split('\n').some((line) => line.includes('duration: DUR.') && !line.includes('ease: EASE')),
  );
  check(
    `every DUR transition carries EASE${uncurved.length ? ` — ${uncurved.join(', ')}` : ''}`,
    uncurved.length === 0,
  );

  // A reveal fires once. Anything that replays on every scroll is noise, not design.
  check('view() is once-and-done', /export const view = [\s\S]{0,120}once: true/.test(motionSrc));
  const reveals = bodies.reduce((n, [, text]) => n + count(text, 'whileInView'), 0);
  const policies = bodies.reduce((n, [, text]) => n + count(text, 'viewport={view('), 0);
  check(
    `every reveal declares its viewport policy (${reveals} reveals, ${policies} policies)`,
    reveals === policies && reveals >= 3,
  );

  // Opacity, transform and clip-path only: nothing here can shift layout.
  const displacing = namedBy(([, text]) =>
    /(initial|animate|exit|whileInView|whileHover|whileTap)=\{\{[^}]*\b(width|height|margin|padding|top|left|right|bottom):/.test(text),
  );
  check(
    `no animation touches a layout property${displacing.length ? ` — ${displacing.join(', ')}` : ''}`,
    displacing.length === 0,
  );

  // One scroll listener for the whole page; the rest observes, and one value drifts.
  const scrollers = mentions("addEventListener('scroll'");
  check(
    `one scroll listener serves the page${scrollers.length ? ` — ${scrollers.join(', ')}` : ''}`,
    scrollers.length === 1,
  );
  check('the parallax rides Framer\u2019s shared scroll value', parallaxSrc.includes('useScroll(') && parallaxSrc.includes('useMotionValue(0)'));
  check('the parallax is gated on reduced motion and on touch', parallaxSrc.includes('usePrefersReducedMotion') && parallaxSrc.includes('useFinePointer'));
  check('the hero separates on two transforms only', heroSrc.includes('useParallax(') && count(heroSrc, 'useTransform(') === 2);

  // Reduced motion: Framer once for the tree, this block for the CSS half.
  check(
    'MotionConfig still answers for the whole tree',
    appSrc.includes('reducedMotion="user"') && /transition=\{\{ duration: DUR\.enter, ease: EASE \}\}/.test(appSrc),
  );
  const reduceBlock = styleSrc.motion.slice(styleSrc.motion.indexOf('@media (prefers-reduced-motion: reduce)'));
  [
    'scroll-behavior', '.marquee-track', '.cursor-ring', '.nav-shell', '.btn-base:hover',
    '.btn-base:active', '.lift:hover', '.shot-frame:hover img', '.hero-media-inner',
    '.nav-panel', '.nav-backdrop',
  ].forEach((needle) => check(`reduced motion still stills ${needle}`, reduceBlock.includes(needle)));
  check('nothing hidden by reduced motion stays hidden', !/\bdisplay:\s*none|visibility:\s*hidden/.test(reduceBlock));
  check(
    'the no-JS gate lifts every baked start',
    /html:not\(\[data-js='true'\]\)\s*\[data-anim\]/.test(styleSrc.motion) && enterSrc.includes('data-anim=""'),
  );

  // Nav, hero and controls.
  check('the current section is marked by a travelling line', navSrc.includes('layoutId="nav-active-line"') && css.includes('.nav-active-line{'));
  check('the CSS hairline steps down for it', /\.nav-link\.is-active::after\s*\{\s*content:\s*none/.test(styleSrc.chrome));
  /* The download is the one filled item in either nav, and the request was a colour claim. Each surface
     takes the pair it already uses for a solid action — the header `btn-solid`, the rail `btn-invert`, the
     button the hero puts on the same photograph — read out of those blocks rather than written a second
     time here, so repainting an action repaints the nav item with it instead of disagreeing. */
  const solidBlock = /@utility btn-solid\s*\{([\s\S]*?)\n\}/.exec(styleSrc.utilities)?.[1] ?? '';
  const invertBlock = /@utility btn-invert\s*\{([\s\S]*?)\n\}/.exec(styleSrc.utilities)?.[1] ?? '';
  const fillBlock = /\.nav-link\[download\]\s*\{([\s\S]*?)\n\}/.exec(styleSrc.chrome)?.[1] ?? '';
  const railFillBlock = /\.hero-rail-link\[download\]\s*\{([\s\S]*?)\n\}/.exec(styleSrc.chrome)?.[1] ?? '';
  const fillOf = (block) => /background:\s*(var\(--color-[\w-]+\))/.exec(block)?.[1];
  const inkOf = (block) => /(^|\n)\s*color:\s*(var\(--color-[\w-]+\))/.exec(block)?.[2];
  check(
    `the primary button states a fill and a label (${inkOf(solidBlock)} on ${fillOf(solidBlock)})`,
    Boolean(fillOf(solidBlock) && inkOf(solidBlock)),
  );
  check(
    `the hero's own action states the inverted pair (${inkOf(invertBlock)} on ${fillOf(invertBlock)})`,
    Boolean(fillOf(invertBlock) && inkOf(invertBlock)),
  );
  check(
    'the header download is filled with the primary pair',
    fillBlock.includes(`background: ${fillOf(solidBlock)}`) && fillBlock.includes(`color: ${inkOf(solidBlock)}`),
    `${inkOf(fillBlock)} on ${fillOf(fillBlock)}`,
  );
  /* The rail's copy could not wear the header's fill: over the photograph cocoa is #39322f on #3b332e, so
     the chip would vanish and the item would read as one more plain label. It takes the inverse instead. */
  check(
    'the rail download is filled with the pair the hero uses on the photograph',
    railFillBlock.includes(`background: ${fillOf(invertBlock)}`) && railFillBlock.includes(`color: ${inkOf(invertBlock)}`),
    `${inkOf(railFillBlock)} on ${fillOf(railFillBlock)}`,
  );
  // Keyed on the attribute, so the five section routes are untouched by construction, and each fill stated
  // once, so a second chip of either colour in the chrome has to be a deliberate edit.
  check(
    'only the download is filled, and the routes keep the label tone',
    count(styleSrc.chrome, `background: ${fillOf(solidBlock)}`) === 1 &&
      count(styleSrc.chrome, `background: ${fillOf(invertBlock)}`) === 1 &&
      /\.nav-link\s*\{[^}]*color:\s*var\(--color-muted\)/.test(styleSrc.chrome),
    `${count(styleSrc.chrome, `background: ${fillOf(solidBlock)}`)} cocoa · ${count(styleSrc.chrome, `background: ${fillOf(invertBlock)}`)} ivory rule(s)`,
  );
  check(
    'the hairline stands down inside the filled label, in either nav',
    /\.nav-link\[download\]::after,\s*\.hero-rail-link\[download\]::after\s*\{\s*content:\s*none/.test(styleSrc.chrome),
  );
  check(
    'the filled item keeps its label light when hovered',
    /\.nav-link\[download\]:hover\s*\{\s*color:\s*var\(--color-on-dark\)/.test(styleSrc.chrome),
  );
  check(
    'and the rail\'s chip keeps its label dark, on the fill that replaces it',
    /\.hero-rail-link\[download\]:hover\s*\{\s*color:\s*var\(--color-cocoa\);\s*background:\s*var\(--color-sand\)/.test(styleSrc.chrome),
  );
  /* `.nav-link[download]` and `.nav-link:hover` are the same specificity, so the fill wins on source
     order alone — in the stylesheet and, since Lightning CSS preserves it, in the build. Same for the
     rail chip against `.hero-rail-link`, whose padding exists for a hairline the chip does not draw. */
  check(
    'the fill is declared after the hover tone it replaces',
    styleSrc.chrome.indexOf('.nav-link[download] {') > styleSrc.chrome.indexOf('.nav-link:hover {') &&
      css.indexOf('.nav-link:hover{') < css.indexOf('.nav-link[download]{'),
    `${styleSrc.chrome.indexOf('.nav-link:hover {')} · ${styleSrc.chrome.indexOf('.nav-link[download] {')}`,
  );
  check(
    'the rail chip is declared after the plain link it overrides',
    styleSrc.chrome.indexOf('.hero-rail-link[download] {') > styleSrc.chrome.indexOf('.hero-rail-link {') &&
      css.indexOf('.hero-rail-link{') < css.indexOf('.hero-rail-link[download]{'),
    `${styleSrc.chrome.indexOf('.hero-rail-link {')} · ${styleSrc.chrome.indexOf('.hero-rail-link[download] {')}`,
  );
  // The same pairs have to reach the browser, not just the stylesheet — an unstyled rail link would be the
  // only visible difference between the two navs.
  const compiledFill = /\.nav-link\[download\]\{([^}]*)\}/.exec(css)?.[1] ?? '';
  const compiledRailFill = /\.hero-rail-link\[download\]\{([^}]*)\}/.exec(css)?.[1] ?? '';
  check(
    'the fill survives the compile',
    compiledFill.includes(`color:${inkOf(solidBlock)}`) && compiledFill.includes(`background:${fillOf(solidBlock)}`),
    compiledFill,
  );
  check(
    'and so does the rail\'s',
    compiledRailFill.includes(`color:${inkOf(invertBlock)}`) && compiledRailFill.includes(`background:${fillOf(invertBlock)}`),
    compiledRailFill,
  );
  check('the mobile panel staggers behind the door', navSrc.includes('staggerChildren') && navSrc.includes('armed && !desktop'));
  check('the hero staggers rather than delays', heroSrc.includes('group({') && heroSrc.includes('staggerChildren'));
  check('the photograph opens on a wipe', heroSrc.includes('variants={WIPE}'));
  // The cursor is fixed at the root, outside every `[data-surface='dark']` subtree, so
  // it has to read the surface from underneath or it is ink on ink.
  check(
    'the cursor answers to the dark surfaces',
    cursorSrc.includes('closest(\'[data-surface="dark"]\')') &&
      cursorSrc.includes('dataset.onDark') &&
      /\.cursor-dot\[data-on-dark='true'\]\s*\{\s*background:\s*var\(--color-on-dark\)/.test(styleSrc.motion) &&
      /\.cursor-ring\[data-on-dark='true'\]\[data-hovered='true'\]/.test(styleSrc.motion) &&
      css.includes('.cursor-dot[data-on-dark'),
  );
  // Six nowrap labels are wider than a phone, and only unlayered CSS can restep them.
  check(
    'the rail wraps rather than clipping on a phone',
    /\.hero-rail\s*\{[^}]*flex-wrap:\s*wrap/.test(styleSrc.chrome) &&
      /\.hero-rail-links\s*\{[^}]*flex-wrap:\s*wrap/.test(styleSrc.chrome) &&
      /@media \(max-width: 480px\)\s*\{\s*\.hero-rail-link\s*\{\s*letter-spacing:\s*var\(--tracking-label\)/.test(styleSrc.chrome) &&
      !styleSrc.chrome.includes('.hero-rail-learn') &&
      !styleSrc.chrome.includes('.hero-rail-social'),
  );
  const pressed = count(styleSrc.utilities, '&:active');
  check(`three controls answer a press in CSS (${pressed})`, pressed === 3);
  check('the real actions answer a tap in Framer', buttonSrc.includes('{...PRESS}'));

  /* ── The first screen on a phone and on a wall ─────────────────────
     Nothing here is a layout claim: the widths themselves were read out of a rendered
     frame (document.scrollW equals the viewport from 320px to 3840px, and no element
     sticks past the frame unclipped). What these pins hold is the three decisions that
     made the copy readable and the fold reachable, since each one is a rule a later
     repaint could quietly undo. */
  check(
    'the rail group is capped to its own box, so labels break instead of running off',
    /\.hero-rail-links\s*\{[^}]*min-width:\s*0;[^}]*max-width:\s*100%/.test(styleSrc.chrome) &&
      /\.hero-rail-links\{[^}]*min-width:0;max-width:100%/.test(css),
  );
  /* The narrow re-weight is two gradients, the same two — a third layer painted across the
     whole frame is the version of this that would flatten the photograph. The blocks are read
     out from their media header rather than matched blind, because the first `.hero-scrim` in
     the file is the wide-frame pair this one replaces. */
  const blockAfter = (src, header, selector) => {
    const at = src.indexOf(header);
    const sel = at < 0 ? -1 : src.indexOf(selector, at);
    const open = sel < 0 ? -1 : src.indexOf('{', sel);
    if (open < 0) return '';
    let depth = 0;
    for (let i = open; i < src.length; i += 1) {
      if (src[i] === '{') depth += 1;
      else if (src[i] === '}' && (depth -= 1) === 0) return src.slice(open + 1, i);
    }
    return '';
  };
  const narrowScrim = blockAfter(styleSrc.motion, '@media (max-width: 767px),', '.hero-scrim');
  check(
    `the crossing scrims are re-weighted below the tablet, not multiplied (${count(narrowScrim, 'linear-gradient')} gradient(s))`,
    count(narrowScrim, 'linear-gradient') === 2 &&
      narrowScrim.includes('var(--scrim-hero-side-narrow) 100%') &&
      narrowScrim.includes('var(--scrim-hero-foot) 66%'),
  );
  /* Both stops come from tokens, and `@theme` is free to prune a token nobody uses — so the
     compiled stylesheet has to carry them, or the media block would resolve to nothing. */
  ['scrim-hero-side-narrow', 'scrim-hero-foot'].forEach((name) =>
    check(
      `token --${name} is declared and survives the compile`,
      styleSrc.tokens.includes(`--${name}:`) && css.includes(`--${name}:`),
    ),
  );
  check(
    'the re-weighted scrim reaches the browser',
    /\.hero-scrim\{background:linear-gradient\(to right, var\(--scrim-hero-side\) 0%, var\(--scrim-hero-side-mid\) 46%, var\(--scrim-hero-side-narrow\) 100%\)/.test(css),
  );
  // Sideways the frame is ~390px tall and the width no longer says anything about the type.
  const landShell = blockAfter(styleSrc.motion, '@media (orientation: landscape) and (max-height: 540px)', '.hero-shell');
  check(
    'a sideways phone re-anchors the hero type to its height',
    /--text-hero:\s*clamp\(1\.45rem, ?6\.6vh, ?2\.3rem\)/.test(landShell) &&
      /--measure-hero:\s*min\(62ch, ?100%\)/.test(landShell) &&
      heroSrc.includes('landscape-short:min-h-0') &&
      heroSrc.includes('landscape-short:pt-[1.1rem]'),
  );
  check(
    'and both tokens survive the compile',
    css.includes('.hero-shell{--text-hero:clamp(1.45rem, 6.6vh, 2.3rem);--measure-hero:min(62ch, 100%)}') &&
      css.includes('.landscape-short\\:min-h-0{min-height:0}') &&
      css.includes('.landscape-short\\:pt-\\[1\\.1rem\\]{padding-top:1.1rem}'),
    `min-h-0:${css.includes('.landscape-short\\:min-h-0{min-height:0}')} pt:${css.includes('.landscape-short\\:pt-\\[1\\.1rem\\]{padding-top:1.1rem}')}`,
  );

  // Tailwind v4 writes `max-[Npx]` as `not all and (min-width:Npx)`, so the widths are
  // matched against every @media condition instead of a single spelling. The 1280 stage
  // left the stylesheet with the old three-column work grid: the portfolio now breaks at
  // 620 and 992, which is every width the page actually needs.
  const mediaQueries = [...css.matchAll(/@media[^{]*/g)].map((m) => m[0].trim());
  [480, 560, 600, 620, 767, 768, 960, 992, 1180, 1200].forEach((width) => {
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
  check(
    'the built CV is the same file the section describes',
    existsSync(path.join(dist, ...cvFile.url.split('/').filter(Boolean))) &&
      readFileSync(path.join(dist, ...cvFile.url.split('/').filter(Boolean))).length === cvFile.bytes,
  );
  const built = readFileSync(path.join(dist, 'index.html'), 'utf8');
  // The pre-boot paint has to agree with the tokens, or the shell flashes the wrong colour.
  check('theme-color is the page token', built.includes('content="#f4f0e9"'));
  const paint = (built.match(/<style>([\s\S]*?)<\/style>/) || ['', ''])[1].replace(/\s+/g, '');
  // Ivory page, ink first screen: the pre-boot band has to agree with the tokens.
  check(
    `inline paint matches the tokens (${paint})`,
    paint.includes('background-color:#f4f0e9') &&
      paint.includes('background-image:linear-gradient(#292725,#292725)') &&
      paint.includes('background-size:100%100vh') &&
      paint.includes('color:#292725'),
  );
  check('the favicon uses the palette, not neon', built.includes("fill='%2339322f'") && built.includes("fill='%23d5c6b9'"));
  check('no webfont CDN request in the shell', !built.includes('fonts.googleapis'));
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
