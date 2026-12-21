/**
 * HTTP smoke — boots Vite's own preview server against `dist/` and checks that the
 * built shell, the generated media, the CV and the SEO files all answer 200 with the
 * right content-type. No browser, no external server, no leftover process.
 *
 * Run with `npm run serve:check` (after `npm run build`).
 */
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';
import { contentCards, galleries, profile } from '../src/data/galleries.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

if (!existsSync(path.join(dist, 'index.html'))) {
  console.error('serve:check — dist/index.html is missing. Run `npm run build` first.');
  process.exit(1);
}

const MIME = {
  // `extname('/')` is empty, so the bare root falls through to the shell.
  '': 'text/html',
  '.html': 'text/html',
  '.txt': 'text/plain',
  '.xml': 'xml',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.pdf': 'application/pdf',
};

const typeOf = (url) => MIME[path.extname(url.split('/').pop()).toLowerCase()] ?? '';

// A thumb + a full-size file per gallery, straight from the generated manifest, so
// this probes exactly what the site references. The GIF keeps its animated original.
const animated = galleries.flatMap((gallery) => gallery.items).find((item) => item.animated);
const media = [
  profile.webp,
  ...galleries.flatMap((gallery) => [gallery.items[0].src, gallery.items.at(-1).full]),
  ...contentCards.map((card) => card.src),
  ...(animated ? [animated.full] : []),
];

const routes = ['/', '/robots.txt', '/sitemap.xml', '/cv/eshiet-ekemini-cv.pdf', '/brand/syntetika.png', ...media];

const server = await preview({
  root,
  preview: { port: 4321, strictPort: true, host: '127.0.0.1' },
  logLevel: 'error',
});

const base = `http://127.0.0.1:${server.config.preview.port}`;
const failures = [];

for (const route of routes) {
  const want = typeOf(route);
  try {
    const res = await fetch(`${base}${route}`);
    const contentType = res.headers.get('content-type') ?? '';
    if (res.status !== 200 || !contentType.includes(want)) {
      failures.push(`${route} → ${res.status} ${contentType} (wanted ${want})`);
    } else {
      console.log(`  · 200 ${(contentType.split(';')[0] ?? '').padEnd(16)} ${route}`);
    }
    await res.body?.cancel();
  } catch (error) {
    failures.push(`${route} → ${error.message}`);
  }
}

// The legacy reference page is a working copy, never a deployed route. Vite's preview
// answers unknown paths with the SPA shell, so judge by content, not by status.
const legacy = await fetch(`${base}/legacy/index.html`);
const legacyBody = await legacy.text();
if (legacyBody.includes('gallery-template')) {
  failures.push('/legacy/index.html still ships the legacy page');
} else {
  console.log('  · n/a   /legacy/index.html falls back to the built shell, not the legacy page');
}

await new Promise((resolve) => server.httpServer.close(resolve));

if (failures.length) {
  console.error('\nserve:check FAILED');
  failures.forEach((line) => console.error(`  · ${line}`));
  process.exit(1);
}
console.log(`serve:check: green — ${routes.length} routes answered`);
