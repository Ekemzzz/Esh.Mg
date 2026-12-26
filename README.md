# Eshiet Ekemini — Social Media Manager Portfolio

A single-page portfolio for **Eshiet Ekemini**, Social Media Manager & Strategist. Built with React, Vite and Tailwind CSS, deployed on Vercel.

🔗 **Live site:** https://moderator-website.vercel.app

## Table of Contents

- [Features](#features)
- [Sections](#sections)
- [Design System](#design-system)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Image Pipeline](#image-pipeline)
- [Verification](#verification)
- [Deployment](#deployment)
- [Accessibility & Performance](#accessibility--performance)
- [Contact](#contact)

## Features

- **Full-viewport hero** built around the portrait: one editorial photograph, graded and scrimmed in CSS, with the wordmark and the header's six items as a rail — the five section routes plus **Download CV** — a serif headline sized to its widest line (four lines on a wide frame), two actions and the count-up figures on the bottom edge.
- **Portfolio records** — eleven projects filed under nine disciplines (Social Media
  Management, Social Media Campaigns, Content Creation, UGC Content, Video Editing, AI Content
  Creation, Community Management, Brand Management, Growth Strategy). The filterable index that used
  to list them is no longer mounted: an experience row opens a project's case-study spread with the
  role, responsibilities, deliverables, measured results where the file carries them, stated impact
  where the record has it, and the project's own files, and the spread steps through all eleven
  records in index order — the only way left into the five design records no row opens.
- **Written case studies** are kept in the repository (`src/data/caseStudies.js`) and checked by
  the suite, but the section is no longer mounted on the page: five engagements (LAOS Network,
  Chaindustry, LAskills, StaFi Protocol, Dexari) set out as background, objectives, challenges,
  strategy, execution, tools, results and lesson, every figure read back out of the portfolio record
  or counted out of the image manifest and tagged community-wide, reported at the time, or directly
  attributable to me.
- **Portfolio galleries** for LAOS Designs (54), LAOS Memes (46) and other project designs (5). Each "view all" modal renders only when opened, and the **lightbox** walks one flat list of 111 images across every gallery boundary, wrapping at both ends (`←` / `→` / `Esc`).
- **Hire Me** section: a five-field brief (name, email, company or brand, service required, project
  description) that validates as it is left, turns its own *Service required* box into a field to type in
  when *Something else* is chosen — for a job the list has no row for — and then gets the brief to an
  inbox. With a Formspree id in
  `formEndpointId` (`src/data/contact.js`) the answers are POSTed to that endpoint and the panel's heading
  becomes the one word `Sent`;
  with the id left empty the form falls back to what it has always done — composing one readable email and
  *showing the draft it wrote*. Four direct channels sit beside it:
  Email, WhatsApp (with the opening line prefilled), LinkedIn and X.
- **Skills marquee**, a numbered services index, an experience timeline of five stated
  engagements each opening its project file, the creative archive, impact numbers,
  seven platform tiles, and client testimonials keyed to the engagements they describe.
- **Custom cursor, spotlight and film grain**, smooth in-page navigation, a scroll-spy underline that travels between links, and one staggered reveal system for every section — still under `prefers-reduced-motion`.
- **Download CV** — the résumé is served as a static PDF and every link to it carries a `download` attribute
  so it saves instead of opening in a tab. Three routes reach it: the fixed header's item after Contact, the
  same item in the hero's rail while the first screen is up, and the link under the hero's metrics — all three
  read `cvFile.label`, so the wording cannot disagree between them. In the two navs it is also the only entry
  that is filled rather than ruled, each wearing the solid-action pair its own surface already uses: cocoa on
  the header's ivory veil, ivory on the photograph behind the rail. The section that used to print the
  document on the page is gone — the file is the résumé, and the page no longer re-types it.
  `src/data/cv.js` still holds the sheet and the suite still decodes the file against it, so a stale
  download stays a failing assertion. `.gitattributes` marks it binary so a checkout on a machine with
  `core.autocrlf=true` cannot rewrite its line endings and break it.
- **Responsive** from a 320px phone to a 3840px wall, with safe-area insets for notched screens. Measured in a rendered
  frame rather than asserted: `document.scrollWidth` equals the viewport at 320 · 360 · 375 · 390 · 414 · 430 · 480 ·
  560 · 620 · 768 · 834 · 1024 · 1280 · 1440 · 1920 · 2560 · 3840, and no element sticks past the frame unclipped at
  any of them. Three things below the tablet are decided rather than left to fall out: the rail's six labels break to
  two lines under ~560px inside a box capped to the rail (`min-width: 0` + `max-width: 100%`), the two crossing scrims
  are re-weighted under 768px because the type column stops being a third of the photograph and becomes all of it —
  the lede's weakest line goes from 1.96:1 against the lit shirt to 6.29:1 — and a phone turned sideways re-anchors
  the hero type to the frame's *height* (`landscape-short`), which is what keeps both actions above the fold of an
  844×390 screen. A 667×375 frame is the one the hero cannot fully fit: the rail labels need a second line there, so
  the action row ends ~23px under the fold and a small scroll brings it in.

## Sections

| Section | Description |
| --- | --- |
| Hero | Portrait, rail (wordmark · Home · About · Services · Work · Contact · **Download CV** — the same six items the fixed header will carry, because the header is hidden while this screen fills the viewport), headline, intro, Explore My Work / Get In Touch, key metrics, CV link |
| About | Three bands: portrait plate beside the standfirst and biography, the ruled fact ledger beside six platform-proficiency bars, then a numbered index of seven disciplines flowing in two columns |
| Services | Nine roles set as four numbered disciplines — a type-only rail (numeral and title) beside ruled role rows listing the services and the projects each was done for |
| Experience | Where the nav's **Work** item lands, headed *Work Experience* over a hairline — the same heading treatment the Services index above it uses. Five engagements stated in their own words — organisation with its years on the same line, title, channels and the work — set two across on a wide screen, each with a route into its project file |
| Content | The archive itself: the three "view all" triggers over all 105 files, each opening a modal that mounts only when it is asked for. The six captioned plates that used to head the section are retired — their files are still gallery items, and their captions still print in the spreads that file them |
| Numbers | Six animated impact statistics |
| Tools | One tier: seven platform tiles with inlined brand glyphs, under a line saying what they are used for, run across the full column and balanced where it has to break. The ruled instrument ledger that used to sit below them — grouped by what each is for, every row marked *in the record · in the repository · stated only* — is unmounted; its rows stay in `src/data/tools.js` as the account of which claims are evidenced |
| Testimonials | Two client quotes, verbatim, set editorially — one to the left of the gutter and one to the right on a single two-column track, both at the same ramp with the attribution pinned to the foot of its column. The Dexari quote, the line that used to close the band naming whose words these were, the sentence that used to stand under the heading, and the wider treatment the leading quote used to get are all gone; the section opens on the rule like the tiles above it |
| Contact | Two columns: the four direct channels as ruled rows that print the address itself — no heading counting them, no word at the end of a row saying what the click does, since the row is the link and the address is its own label — with the ruled hiring ledger beneath them, and the brief form beside both — five fields, inline errors, a posted brief where an endpoint is wired and a composed draft rather than a claimed "sent" where it is not, and a *Service required* box that becomes a field to type in — in its own place, rather than opening a second one — only when the visitor chooses *Something else*. The sentences that used to stand under the heading, under the company field, under the service select and under the field grid are gone, as is the numbered *What happens next* sequence and the note beneath the channels; the ledger is where the reply time is now stated |
| Footer | A colophon rather than a second nav: the mark and the name with the role, the sentence that used to stand under them now gone, then four equal columns — the five nav sections, the four sections below the fold, the four disciplines deep-linked into the Services index and the four channels — closing with the copyright, five social marks under no label and a route back to the top |

## Design System

The visual language is editorial rather than dashboard: a warm-grey studio palette, one
high-contrast serif doing the talking, square-cornered panels, hairline rules and
photography carrying the colour. Nothing neon, nothing bubbly, minimal chrome.

**Files** — `tailwind.css` is only six `@import`s; the system itself is split by concern:

| File | Holds |
| --- | --- |
| `src/styles/tokens.css` | every `@theme` value: palette, type ramps, rhythm, radius, shadow, easing |
| `src/styles/base.css` | element defaults — reset, headline treatment, focus ring, dark-surface role remap |
| `src/styles/utilities.css` | composite `@utility` patterns (`panel`, `lift`, `eyebrow`, `btn-solid`, `field`…) |
| `src/styles/chrome.css` | fixed nav, hero rail, mobile panel, backdrop |
| `src/styles/motion.css` | the hero photograph stack, marquee, cursor, spotlight, grain, and the no-JS / reduced-motion gates |

**Palette** — six reference swatches plus the derived steps they cannot express. Only
the first block is ever hand-picked; every alpha step is `color-mix()` from its own swatch.

| Token | Hex | Role |
| --- | --- | --- |
| `ivory` | `#f4f0e9` | the page |
| `paper` | `#ffffff` | raised cards, logo tiles |
| `band` | `#eae3d9` | tonal section bands, nav panel |
| `sand` | `#d5c6b9` | rules, tag fills, emphasis on dark |
| `taupe` | `#a9a5a3` | warm grey, secondary text on dark |
| `umber` | `#6e5c4e` | the accent tone (links, emphasis) |
| `cocoa` | `#39322f` | solid actions, dark bands |
| `espresso` | `#221e1c` | overlay scrim |
| `ink` | `#292725` | body copy |
| `muted` | `#6b635c` | secondary copy — 5.2:1 on ivory, 4.6:1 on a band |
| `faint` | `#857d75` | `input::placeholder` only — 3.6:1, never rendered copy |

Components never name a swatch. They bind to **roles** — `bg-page`, `text-ink`,
`text-muted`, `border-line`, `text-accent`, `bg-solid`, `text-on-dark`, `bg-scrim` — so a
palette swap stays inside `tokens.css`. A subtree that opts into `data-surface="dark"`
gets every role remapped at once (base.css), which is why the hero, the impact band and
the three overlays need no colour classes of their own. The custom cursor is the one
element outside every subtree — it is fixed at the document root — so `CursorLayer` reads
the dark ancestor under the pointer instead, and `motion.css` swaps its ink for ivory and
sand. Without that the ring and dot are ink on a dark photograph, about 1.2:1.

**Type** — `Playfair Display` (variable, self-hosted) for every headline, figure and
italic accent; `DM Sans` for body, navigation and labels. Sizes carry their own optical
leading, tracking and weight, so one class is enough: `text-hero` (the first screen only),
`text-display-1` … `text-display-5`, `text-title`, `text-lede`, `text-body*`, `text-metric`,
`text-eyebrow`, `text-nav`, `text-label`. `smoke.mjs` recomputes WCAG contrast from the
compiled tokens — body copy
measures 13.1:1, secondary copy 5.2:1 on ivory and 4.6:1 on a band, the dark band 11.1:1.

**Primitives** — repeated markup became a system instead of a copy-paste: `<Container>`
(`shell` / `wide` / `mid`), `panel` + `lift` for cards, `eyebrow` / `label-caps` /
`hairline` for labels and rules, `btn-base` + `btn-solid` / `btn-outline` on the page and
`btn-invert` / `btn-ghost` over photography, `measure` / `measure-hero` + `lede` /
`lede-hero` for text columns, `icon-btn` for overlay controls, `field` for inputs,
`photo-scrim` for captions, `index-numeral` / `tick-item` for the numbered
About and Services indices (tabular lining figures, a dash instead of a disc bullet),
`plate` for the matted print wherever a figure carries one (a second offset
hairline), `chip` for a secondary action set inline (a route into a project file, a draft copied, a filter
toggle whose pressed state is the ARIA state), and `shot-frame` for the portfolio tile's image
field that clips, paper-grounds and lifts its own print on hover (its index is no longer on the
page, so only the suite renders it), and the hero's `hero-media` /
`hero-grade` / `hero-scrim` / `hero-noise` layers for the one place a photograph carries
type. `ui/Enter.jsx` is the matching markup primitive — `<Enter>`, `<EnterGroup>` and
`<EnterItem>`, any tag, one curve.

**Motion** — one animation system, defined in one file: `src/utils/motion.js` holds a
single curve (`EASE`, the JavaScript spelling of `--ease-editorial`), five durations
(`press` 0.18s · `swap` 0.26s · `enter` 0.55s · `rise` 0.85s · `hero` 1.6s), four
variants (`RISE`, `NUDGE`, `FADE`, `WIPE`), a `group()` helper that staggers children
rather than numbering them, and the `PRESS` gesture. Every component reaches for those
and nothing else — no file in `src/` writes its own bezier or its own number, and
`smoke.mjs` fails the build if one does. Elevation still reads as paper
(`--shadow-veil`, `--shadow-lift`, `--shadow-photo`) rather than glow.

**Who owns what** — CSS owns the states an element answers on its own: hover, focus,
pressed, and anything that runs forever (the marquee, the film grain, the cursor spring).
Framer owns arrival, departure and re-flow: the scroll reveals, the mobile panel, the
project spread, the three overlays and the nav's active
underline. That split is a requirement rather than a taste — the CSS half has to keep
working with script switched off, and a stylesheet cannot say *leave in the order you
arrived*.

**Reveals** — `ui/Enter.jsx` is the whole API: `<Enter>` for a single block, and
`<EnterGroup>` / `<EnterItem>` where a set of children belongs together and fits on one
screen (the impact strip, the platform tiles, the three archive galleries, the hero's
rail and headline). Anything taller than a viewport observes itself instead — the
five experience rows arrive as they are reached, because a
group that long would animate its last rows off-screen. Every reveal is `once: true`:
scrolling back never replays a section, and nothing on the page bounces, loops or
follows the cursor except the three ambient layers that already did on the old site.

**What does not move** — nothing animates width, height, margin or offset, so no
animation here can cause a layout shift; where a set changes size, as the retired grid did,
it re-flows through Framer's
`layout` projection, which measures without touching document flow. An image moves at
most twice in its life: a clip-path wipe as it arrives, and 4.5% of scale on hover.
One scroll listener serves the entire page (the scroll shortcuts', passive, re-rendering
only when a flag actually changes); one `useScroll` value drives the hero's parallax and
everything else is IntersectionObserver.

**Reduced motion** — answered in three places and never a fourth.
`<MotionConfig reducedMotion="user">` stops every Framer transform, including gestures
and the `layoutId` underline, which motion-dom drops to an instant change; `useParallax`
pins its readout to zero on touch and under reduced motion, because a MotionValue is a
readout rather than a transition and the config cannot reach it; and the
`prefers-reduced-motion` block in `motion.css` handles the CSS half — the marquee stops,
hovers lose their lift, the panel stops sliding, the hero's compositor layer is released.
Opacity and colour keep their meaning, displacement stops, and nothing is hidden: a
visitor who asked for stillness reads exactly the same page.

**Without script** — Framer writes an animated element's `initial` opacity into the
server-rendered markup, so every animated node carries `data-anim` and `motion.css`
lifts it back to visible under `html:not([data-js='true'])`. The two scroll shortcuts are
the one deliberate exception, since without script a press on them does nothing at all.
`smoke.mjs` audits both rules: every baked start must be gated, and the nav must arrive
with no baked style whatsoever.

**The first screen** — the hero is the one place the system lets a photograph do the work.
Four stacked layers in `motion.css`: `.hero-img` (a top-anchored crop of the 2:3 portrait —
the head sits high in the frame, so `object-position: 50% 0%` is the only position that
frames it instead of cutting through it — plus a desktop scale/shift that lifts the subject
clear of the headline column, and a filter that brightens rather than dims a studio frame),
`.hero-grade` (umber at 42% through `mix-blend-mode: color`, so the frame keeps its luminance
and takes the studio hue), `.hero-scrim` (two crossing gradients that carry the type and die
out before the face) and `.hero-noise`. The five `--scrim-hero-*` stops live in `tokens.css`,
so the whole treatment is still one palette decision — and they are measured, not guessed:
the portrait runs from L 0.026 above the head to L 0.48 across the shirt, and each stop is
the lightest one that keeps the ivory and sand type at 5:1 or better over it. The entrance
is one sequence rather than five
separate delays: the rail arrives on `NUDGE`, the headline a line at a time on `RISE`, the
photograph on `WIPE`, all of it timed by three `group()` parents — and the only bespoke
timing on the page lives here, because nothing above the fold is waiting for a scroll.
As the screen leaves, the photograph trails and the type leads by 12% of the distance;
that parallax is the site's only scroll-driven transform and it is switched off wholesale
on touch and reduced-motion screens (`.hero-media-inner` carries the `will-change`, the
image itself never does). The rail carries `navItems` — the five routes from `navLinks` plus `navCv`, the
sixth item that leaves the page for the file instead of moving within it — which is the same list the fixed
header renders and the header's mobile panel stacks. The footer's Navigate column keeps the five alone: a
link that leaves the page does not belong among the section anchors. The download is the one filled label in
either nav, and it takes the pair its own surface uses for a solid action: `.nav-link[download]` paints it
with `btn-solid`'s cocoa on the header's ivory veil, `.hero-rail-link[download]` paints it with `btn-invert`'
ivory on the photograph, where cocoa on cocoa would read as plain type. Both keep the nav's own type so the
row still reads in one voice, and both stand the hover hairline down inside the fill. While the first
screen fills the viewport the header is
`visibility: hidden`, which also takes it out of the accessibility tree, so the rail *is*
the navigation there; `aria-label="Primary"` keeps the two landmarks apart once the reader
is further down and both exist. It is a wrapping flex row, not a grid: on a phone the links
drop below the wordmark, and below 480px their tracking steps from `--tracking-nav` to
`--tracking-label`. That step was measured against five labels — about 298px of tracked type inside the
342px a 390px screen leaves once the gutter is paid — and the sixth item costs roughly 128px more (eleven
tracked characters plus the chip's own `1.05rem` of side padding). So the row now holds one line down to
about 490px and the chip wraps under the five routes below that, which is what `flex-wrap` on both the rail
and the link group, with `row-gap`, is there for: the surplus drops to a second line instead of being cut by
the section's `overflow: hidden`.

## Tech Stack

- **React 19** + **Vite 8** (JavaScript, no TypeScript layer).
- **Tailwind CSS v4**, CSS-first: design tokens live in `@theme` inside `src/styles/tokens.css`,
  so there is no `tailwind.config.js` and no PostCSS file. See [Design System](#design-system).
- **Framer Motion 15** for everything with a beginning and an end: the `Enter` / `EnterGroup`
  reveals every section uses, the hero's staggered entrance and parallax, the mobile nav panel
  and its `layoutId` active underline, the overlays, the scroll buttons, and in the portfolio the
  staggered arrival of a case-study spread. Hover,
  focus, press, the infinite marquee, the film grain and the cursor spring stay plain CSS and one
  small rAF loop — a state an element answers by itself does not need a runtime.
  Nothing else animates: there is no second animation library and no hand-rolled reveal observer.
- **Lucide** for UI glyphs and inline **Simple Icons** paths for the nine brand marks (`ui/BrandIcon.jsx`) — the Font Awesome CDN is gone, so no render-blocking third-party CSS.
- **Playfair Display Variable** (display) and **DM Sans Variable** (body/UI), self-hosted
  through `@fontsource-variable/*` and subset by `unicode-range` — no font request leaves
  the origin. Georgia is the serif fallback, `Helvetica Neue`/Arial the sans fallback.
- **sharp** (dev-only) for the image pipeline.
- **Vercel** for hosting; [`vercel.json`](./vercel.json) keeps `cleanUrls`.

## Project Structure

```
.
├── .gitattributes                 # served binaries stay byte-exact — a PDF is not a text file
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
    ├── styles/                    # tokens.css (@theme), base.css, utilities.css,
    │                              # chrome.css, motion.css — imported by tailwind.css
    ├── data/                      # site copy, links, contact (form rules + copy), services,
    │                              # projects, caseStudies, experience,
    │                              # stats, tools, testimonials, cv, galleries (generated)
    ├── hooks/                     # scroll-spy, parallax, count-up, focus trap,
    │                              # body-scroll lock, media queries
    ├── utils/                     # richText (inline **bold**), motion (the whole animation
    │                              # vocabulary), contact (validation, mailto composition and the
    │                              # form-service post, all pure apart from the injected transport)
    └── components/
        ├── layout/                # Navbar, Footer, SkipLink, ScrollButtons, HireMeSticky
        ├── sections/              # one file per page section (Work.jsx and CV.jsx among them, unmounted)
        ├── cases/                 # CaseStudies, CaseStudy, BarList, GrowthPairs — written but
        │                          # no longer mounted by App.jsx
        ├── experience/            # Experience, Engagement (the rows)
        ├── portfolio/             # FilterBar, ProjectTile (the retired index) and ProjectDetail
        │                          # (the case-study spread the rows open)
        ├── gallery/               # GalleryTrigger, GalleryModal, Lightbox
        ├── ui/                    # Button, Container, Divider, Enter, SectionHeading,
        │                          # CountUp, BrandIcon, AttributionMark…
        └── fx/                    # CursorLayer, Spotlight, FilmGrain
```

## Getting Started

Requires **Node 20.19+**.

```bash
npm install
npm run dev        # http://localhost:5178 (pinned in vite.config.js)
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

Totals: **96.4 MB of masters → 9.8 MB served**, and `public/media/` is gitignored
because `predev`/`prebuild` recreate it. To add or rename a file, drop it in
`media-originals/<gallery>/`, add the matching entry to
`scripts/gallery-source.json`, and run `npm run images:build`.

## Verification

```bash
npm run build && npm run smoke && npm run serve:check
```

`smoke.mjs` renders `App.jsx` with `renderToStaticMarkup` and checks 702 assertions:
section landmarks, the per-section component counts, gallery manifest totals
(54/46/5 = 105, 111 lightbox items), `alt` coverage, lazy/eager image split, every
external link, ARIA id wiring, heading order, absolute Open Graph URLs, and the
presence of each design token and breakpoint in the compiled CSS — including the
palette, the role aliases, WCAG contrast ratios recomputed from the built tokens, the
type ramps, the shipped woff2 subsets and every compiled `@utility`. The first screen's small-frame decisions are
pinned as rules rather than as pixels: the rail's `min-width: 0` / `max-width: 100%` caps, the re-weighted scrim pair
with both new tokens reaching the compiled stylesheet, and the sideways `--text-hero` / `--measure-hero` overrides
alongside the two `landscape-short` utilities the hero section relies on.

The animation system is asserted as a system rather than reviewed as a style: exactly one
bezier and no duration literals anywhere in `src/`, one reveal API with the retired
`Reveal`/`useReveal`/`.reveal` mechanism gone for good, every `whileInView` paired with a
`once: true` viewport policy, no animation naming a layout property, one scroll listener,
`MotionConfig reducedMotion="user"` with its default transition, the eleven entries the
reduced-motion block must still cover, and that every `initial` opacity the server baked
carries `data-anim` — except the two scroll shortcuts, which are counted as the exception.

The portfolio is held to its brief as well as its layout: the nine categories must appear
in the order given, every project must be filed under at least one of them and must state a
role, responsibilities and deliverables, every image a spread mounts must resolve to a file
in the generated manifest, and every result figure must be on the allow-list of numbers the
pre-migration site already carried — a new number means editing that allow-list on purpose.
The suite then renders `Work` itself, at all ten filter values, to prove the chips still
filter (including the two disciplines that return an explanation instead of an empty grid),
pins that the page mounts no tile, links to `#work` nowhere and prints neither the UGC/AI
caveat nor the line that handed the grid on to the archive, counts which project names survive
on the page once the index is off it, renders every project spread, and checks that the
2.4 MB animated master is never requested on page load.
(The old three-column work grid was the last user of the 1280px stage, so the breakpoint list
now stops at 1200px.)
The case studies are checked the same way they are written, and still rendered for the purpose — on
their own, since `App.jsx` no longer mounts the section: each must carry all eleven fields, its
result figures must match `projects.js` byte for byte, no figure may render without one of the
three attribution tags, community-wide numbers may never be tagged as directly mine, and a chart
may only exist where its data does — so a growth comparison appears for the four engagements that
reported growth and not for Dexari, and the dated timeline appears only for LAOS, whose filenames
carry the day each file was made. Every tool named has to appear in the project's own record or in
the platform grid, and the two monthly file counts have to add up to the stamped total.
Tools, Testimonials and the CV are held to the same rule — the section may not say anything the
record does not. The experience timeline is written in its own words now, wider than the portfolio
tiles on purpose, so the suite checks the difference instead of banning it: every row must stand for
engagements `projects.js` holds and name the client it holds them under, no row may claim a longer
tenure than the record gives the same engagement, its dates may only differ from the CV's on the two
lines the record itself widens, the one dated engagement it leaves out must be the one the CV has no
line for, every bullet must reach the page without the dash its list marker already prints, the years
on the organisation line must be the ones the stated period holds, no row may count how long it ran,
the list must stay paired two across, and a case-study
hand-off is only offered where a dossier exists and must land on it. The instrument ledger is
unmounted, so the suite pins its absence — no group title, no row and neither of its two headings
may print in the section — and holds the retained rows to their own record instead: every one must
carry an evidence tier the legend defines, and the legend may not define a tier nothing claims. A
platform can be added to the tiles but cannot be quietly asserted. The two testimonials are held to
the data word for word, and the suite pins that the deleted quote, the band's closing line and the
sentence under the heading stay off the page, and that the pair is a pair — no card spanning the row,
no wider ramp, both attributions pinned to the foot of their column, the LAOS quote left of the
Chaindustry one. The CV
sheet — rendered on its own inside the suite, since the page no longer mounts the section — is
checked against the file on disk: the same byte count, an intact
`%PDF-1.4` header and `%%EOF` trailer, the page count it states, and the three routes to it — the header's
item, the rail's copy of it and the hero's link — all carrying the same `download` filename. The file is then
decoded and read
back. Its content streams come off ASCII85 outside
Flate, the strings the two pages show are collected in order (which is also what makes the text
selectable, so a file that decodes to nothing fails here rather than passing a byte count), and every
line the sheet prints has to be among them — the header, the summary, all sixteen skills, every
organisation, title, period, channel list and duty, the six platforms — while the copy the sheet gave
up has to be absent from it. That is the check this site owed: the button once offered an older printing
of the résumé while the section moved on, and nothing could tell. The five experience rows are held to
the Experience timeline as well, in role, years, channels and every sentence, so the section, the
record and the download are one text. The two titles that belonged to the CV alone are
pinned absent, and the merged Dinari and Dexari line still has to carry its label and both timeline
anchors — nothing on the page now mentions that Syntetika is missing from the CV. The summary and the
sixteen skill lines are held to the page by the same derived check, the earlier printing's own opening sentence
and its bracketed platform list are pinned absent, the headline is pinned to the sheet rather than to a
page count the file no longer has, and every skill line and every duty has to arrive as
its own ruled row. The four contact lines are counted in that same sweep, and the country the fifth one
used to give is pinned absent page-wide. The aside beside the sheet is pinned absent as well — heading,
definition rows, reconciliation note and the column that held them — its data keys deleted with it, and
the row of file facts under the download button pinned to keep printing, in the plural the document now
needs. The `Platforms:` row is pinned
to the six names the sheet carries, TikTok in and GitHub out so it matches the tiles above it, and the
`Language:` line is pinned off the page with the block retitled for what is left. The
website row is pinned off the sheet too, label and export deleted with it, and off the download with
them. And the section itself is pinned off the page: no `<section id="cv">`, no `href="#cv"` anywhere (the
footer's "On this page" column gave up its entry with it), neither its heading nor its opening summary
printing, and one fewer `btn-base` action — four pins, so a sheet that came back through a data edit would
have to be a deliberate one.
Lastly, no component may set copy in `--color-faint`: at 3.6:1 it belongs to placeholder text, and
everything a visitor has to actually read carries an AA-passing tone and is distinguished
typographically instead.
The Hire Me section is checked against the brief word for word — the headline, the sentence under it,
the five field labels in the order given, and all four disciplines present in the service select under
their real names. The transport is tested on both sides. The rules run as the component runs them: an empty
brief fails on all five fields and points at the first one, spaces do not count as an answer, `ada at brand`
fails on format rather than presence, a brief of any length is accepted, and a service value the page never
offered is not accepted. A complete brief is then *composed* and asserted on — subject, signature block, and a
`mailto:` in which an `&`, a `"` or a line break typed by the visitor can neither end the query early nor break
out of the attribute. And the post is run against an injected transport, so no test ever spends a live
submission: the payload is the five answers plus `_subject` and an empty `_gotcha`, the discipline travels as
its label rather than its option id, and any refusal — including a 200 whose body says no — comes back as a
failure that falls the visitor back to the written draft. Nothing at rest may claim a message was sent, the
one panel that does claim delivery is held to the reply time the hiring ledger already promises, and a
`<noscript>` route has to survive without the
form. The four channel rows are pinned as they now read: each is one link printing its own address, and
the words that used to sit at the end of them ("Compose", "Open chat", "View profile") are counted absent
page-wide, with a data-level check behind them so putting `action` back on a record fails even before
anything renders. The eyebrow that headed the column, "Four ways in", is pinned off the page too. The
line that used to stand under the rows ("Email keeps the whole brief in one place…") and the numbered
"What happens next" sequence went out on instruction as well, so each deleted sentence is counted absent
page-wide by fragment — the data no longer holds the copy, so nothing derived can prove it stayed off the
page — and the section is pinned to carry no `<ol>` and exactly one heading below its own, the form's.
The four keys those blocks were exported under (`channelsLead`, `channelsNote`, `whatTitle`, `whatNext`)
are deleted rather than left unread, because an export nothing renders is a claim nobody is checking. What
the deletion took with it is worth naming: the WhatsApp row still carries its prefilled opening line in
the href and the ledger still reads `Within 24 hours`, but the promise to agree scope, dates and a number,
or to point somewhere better when it does not fit, now stands nowhere on the page.
Four lines of form copy went the same way — the sentence under the heading ("Five fields. It opens your
mail app…"), the one counting the fields ("All five are needed — the last one is the one I answer."),
the hint under the company field and the guidance under the service select — each counted absent by
fragment, with `intro`, `requiredLegend` and both fields' `help` keys deleted from the data rather than
left unread. The missing-address line now reads "Please
enter your email.", the wording asked for, in the section's own sentence case. And *Something else* is no
longer a dead end: choosing it turns the *Service required* box itself into a field to type in, which smoke
renders from `OtherService` rather than from a copy, and which is deliberately not a sixth field — never
validated, never counted, travelling in the draft as `Service required: <the visitor's words>` (and as
`Something else` alone when nothing was typed), with the same phrase naming the subject, and dropped
outright if a real discipline is chosen afterwards. The second labelled box this used to open is gone: its
`otherNote.label` key is deleted and both its words and its id are counted absent in the rendered section.
A static render cannot see the gate that swaps the control, so the condition is read out of
`ContactForm.jsx` and pinned there: one place, opening on the hatch value alone, under the service
control's own id, keeping the arrow as the way back to the list. The sentence that used to explain the
select is gone with them, so the field is now label, options and typed answer only.
The footer is held to the same bar as a nav: four link columns, no `nav-link`, no `btn-base`, and
every one of its in-page anchors — including the four discipline deep links — resolving to an `id` that
is actually rendered.
The download item is pinned on its own terms in both navs: the exact wording ("Download CV", not "Download the
CV"), its place after Contact, a route to the file rather than an anchor, the rendered `download`
attribute on each copy of the link, an empty spy list so the travelling line can never land on it — and that
the footer's Navigate column still carries only the five section anchors, since a link that leaves the page
has no business among them. The rail is held to the same six in the same order as the header, which is the
only way the first screen can offer the file at all while the header is hidden.
The same colour claim is checked rather than admired: both pairs are read out of the button primitives —
`btn-solid` for the header, `btn-invert` for the rail, because cocoa on a cocoa-dark photograph is no chip at
all — each nav rule has to carry its exact pair, only one rule may carry either at all (the five routes keep
`--color-muted`), the hairline has to stand down inside both blocks, each hover has to keep its label legible
on the fill that replaces it, and both pairs have to survive the compile in the order that lets the fill
outrank the tone it replaces.
`serve:check.mjs` boots Vite's own preview server and asserts that the shell, media,
CV, robots and sitemap all answer 200 with the expected content-type.

## Deployment

Vercel auto-detects the Vite project: build command `npm run build`, output directory
`dist`. Pushing to the linked repository triggers a redeploy. `prebuild` runs the sharp
pipeline, so the deploy needs sharp's native binary (a devDependency) — it installs
cleanly on the default Vercel build image; if it ever fails, commit `public/media/`
instead of gitignoring it.

## Accessibility & Performance

- Every animation respects `prefers-reduced-motion`: count-up, marquee, hero entrance,
  panel slide and all Framer Motion transforms (`MotionConfig reducedMotion="user"`).
  The hero's scroll-linked drift is a parallax of a few percent, so it stays subtle.
- Named landmarks (`aria-labelledby` on each section), `aria-modal` dialogs with a real
  focus trap and focus return, and a skip link that targets a focusable `<main>`.
- `Esc` closes in order: mobile nav → lightbox → project spread → gallery; `←` / `→` step the
  lightbox, and the spread's own arrows step through all eleven records in index order, since the
  filtered result set they used to follow is off the page.
- The page carries no `aria-pressed` control at all now that the index is unmounted: its filter chips
  were toggle buttons inside a labelled group rather than fake nav links, and the suite still renders
  them that way. The page keeps its three real actions (`btn-base` — two in the hero and the
  brief form's submit) and nothing else. The footer's columns and the Hire Me channels are links.
- One `<h1>`, no skipped heading levels, no heading nested in a button.
- Images are `loading="lazy"` except the LCP portrait, which is preloaded with
  `fetchpriority="high"`; all of them ship intrinsic dimensions.
- No third-party requests at all: fonts, icons and favicon are self-hosted or inline.

## Contact

- **Email:** ekemini456@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/ekemini-eshiet-864910336
- **X / Twitter:** https://x.com/ekemini58110
