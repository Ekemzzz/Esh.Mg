# Eshiet Ekemini — Community Manager Portfolio

A single-page portfolio for **Eshiet Ekemini**, Community Manager & Strategist. Built with React, Vite and Tailwind CSS, deployed on Vercel.

🔗 **Live site:** https://moderator-website.vercel.app

## Table of Contents

- [Features](#features)
- [Sections](#sections)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Image Pipeline](#image-pipeline)
- [Verification](#verification)
- [Deployment](#deployment)
- [Accessibility & Performance](#accessibility--performance)
- [Contact](#contact)

## Features

- **Animated hero** with a two-line typewriter headline and scroll-triggered count-up metrics.
- **Portfolio galleries** for LAOS Designs (54), LAOS Memes (46) and other project designs (5). Each "view all" modal renders only when opened, and the **lightbox** walks one flat list of 111 images across every gallery boundary, wrapping at both ends (`←` / `→` / `Esc`).
- **Contact form** that composes a `mailto:` — no backend, no third-party quota — alongside six direct channels.
- **Skills marquee**, services grid, work case studies, content showcase, impact numbers, tools and client testimonials.
- **Custom cursor, spotlight and film grain**, smooth in-page navigation, scroll-spy active-link highlighting, and staggered scroll-reveal animations.
- **Download CV** button that opens the PDF résumé.
- **Responsive** from small phones to wide desktop, with safe-area insets for notched screens.

## Sections

| Section | Description |
| --- | --- |
| Hero | Headline, intro, CTAs (See My Work, Get in Touch, Download CV), key metrics, portrait card |
| About | Background, skill pills, four info rows, platform-proficiency bars |
| Services | Eight community-management services |
| Work | Seven case studies with result metrics |
| Content | Six captioned cards plus three gallery triggers |
| Numbers | Six animated impact statistics |
| Tools | Seven platforms & tools |
| Testimonials | Three client quotes |
| Contact | Message form plus Email, LinkedIn, X/Twitter, Discord, WhatsApp and Website links |

## Tech Stack

- **React 19** + **Vite 8** (JavaScript, no TypeScript layer).
- **Tailwind CSS v4**, CSS-first: design tokens live in `@theme` inside `src/styles/tailwind.css`, so there is no `tailwind.config.js` and no PostCSS file.
- **Framer Motion 15** for the overlays, reveals, hero entrance, scroll buttons and cursor springs. The infinite marquee and hover states stay plain CSS keyframes.
- **Lucide** for UI glyphs and inline **Simple Icons** paths for the nine brand marks (`ui/BrandIcon.jsx`) — the Font Awesome CDN is gone, so no render-blocking third-party CSS.
- **Inter Variable**, self-hosted through `@fontsource-variable/inter`, falling back to `Arial, Helvetica, sans-serif`.
- **sharp** (dev-only) for the image pipeline.
- **Vercel** for hosting; [`vercel.json`](./vercel.json) keeps `cleanUrls`.

## Project Structure

```
.
├── index.html                     # Shell: meta, OG, canonical, preloads, inline favicon
├── vite.config.js                 # React + Tailwind plugins, `@` -> src/
├── scripts/
│   ├── optimize-images.mjs        # masters -> public/media + src/data/galleries.js
│   ├── gallery-source.json        # image order, alt text and captions (content authority)
│   ├── smoke.mjs                  # SSR assertion suite
│   └── preview-smoke.mjs          # HTTP assertion suite against dist/
├── media-originals/               # 106 masters, tracked but never deployed
├── public/
│   ├── brand/                     # seven project logos (ASCII names)
│   ├── cv/eshiet-ekemini-cv.pdf
│   ├── media/                     # generated derivatives (gitignored)
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── main.jsx / App.jsx         # mount, overlay state, Escape chain
    ├── styles/                    # tailwind.css (@theme), motion.css, chrome.css
    ├── data/                      # site copy, links, services, projects, stats, tools,
    │                              # testimonials, galleries (generated)
    ├── hooks/                     # scroll-spy, reveal, count-up, typewriter, focus trap,
    │                              # body-scroll lock, media queries
    └── components/
        ├── layout/                # Navbar, Footer, SkipLink, ScrollButtons, HireMeSticky
        ├── sections/              # one file per page section
        ├── gallery/               # GalleryTrigger, GalleryModal, Lightbox
        ├── ui/                    # Button, Pill, Reveal, CountUp, Typewriter, BrandIcon…
        └── fx/                    # CursorLayer, Spotlight, FilmGrain
```

## Getting Started

Requires **Node 20.19+**.

```bash
npm install
npm run dev        # http://localhost:5173
```

`npm run dev` and `npm run build` both run `npm run images:build` first, so the
derivatives in `public/media/` always match the masters in `media-originals/`.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server (generates media first) |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run images:build` | Re-run the sharp pipeline only |
| `npm run smoke` | Server-render `App.jsx` and assert the content inventory |
| `npm run serve:check` | Fetch the built routes and check status + content-type |

## Image Pipeline

`scripts/optimize-images.mjs` reads `media-originals/` and writes two WebP sizes per
image — a 320px square thumbnail (q72) and a ≤1200px lightbox view (q74) — plus the
generated manifest `src/data/galleries.js`, which carries intrinsic dimensions so no
`<img>` shifts layout. The animated meme GIF passes through untouched so its loop
survives in the lightbox.

Totals: **96.5 MB of masters → 10.0 MB served**, and `public/media/` is gitignored
because `predev`/`prebuild` recreate it. To add or rename a file, drop it in
`media-originals/<gallery>/`, add the matching entry to
`scripts/gallery-source.json`, and run `npm run images:build`.

## Verification

```bash
npm run build && npm run smoke && npm run serve:check
```

`smoke.mjs` renders `App.jsx` with `renderToStaticMarkup` and checks 144 assertions:
section landmarks, the per-section component counts, gallery manifest totals
(54/46/5 = 105, 111 lightbox items), `alt` coverage, lazy/eager image split, every
external link, ARIA id wiring, heading order, absolute Open Graph URLs, and the
presence of each design token and breakpoint in the compiled CSS.
`serve:check.mjs` boots Vite's own preview server and asserts that the shell, media,
CV, robots and sitemap all answer 200 with the expected content-type.

## Deployment

Vercel auto-detects the Vite project: build command `npm run build`, output directory
`dist`. Pushing to the linked repository triggers a redeploy. `prebuild` runs the sharp
pipeline, so the deploy needs sharp's native binary (a devDependency) — it installs
cleanly on the default Vercel build image; if it ever fails, commit `public/media/`
instead of gitignoring it.

## Accessibility & Performance

- Every animation respects `prefers-reduced-motion`: typewriter, count-up, marquee, caret,
  card glow, panel slide and all Framer Motion transforms (`MotionConfig reducedMotion="user"`).
- Named landmarks (`aria-labelledby` on each section), `aria-modal` dialogs with a real
  focus trap and focus return, and a skip link that targets a focusable `<main>`.
- `Esc` closes in order: mobile nav → lightbox → gallery; `←` / `→` step the lightbox.
- One `<h1>`, no skipped heading levels, no heading nested in a button.
- Images are `loading="lazy"` except the LCP portrait, which is preloaded with
  `fetchpriority="high"`; all of them ship intrinsic dimensions.
- No third-party requests at all: fonts, icons and favicon are self-hosted or inline.

## Contact

- **Email:** ekemini456@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/ekemini-eshiet-864910336
- **X / Twitter:** https://x.com/ekemini58110
