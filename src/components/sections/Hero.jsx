import { useRef } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { motion, useTransform } from 'framer-motion';
import Button from '../ui/Button';
import Container from '../ui/Container';
import HeroMetrics from './HeroMetrics';
import { useParallax } from '../../hooks/useParallax';
import { NUDGE, RISE, WIPE, group, mountRise } from '../../utils/motion';
import { hero, navItems, site } from '../../data/site';
import { cvUrl } from '../../data/links';
import { cvFile } from '../../data/cv';
import { profile } from '../../data/galleries';

/* ── The first screen, in one sequence ────────────────────────────────────
   Three groups, three start times, and no movement the rest of the page has not
   already used: the rail arrives on `NUDGE`, the type and the actions on `RISE`, the
   photograph on `WIPE` — the same three variants every section reveals with. What is
   peculiar to the first screen is only the cadence, because nothing here is waiting
   for a scroll to tell it when to start.

   The rail comes first because it is how you leave, the photograph opens underneath
   everything, and the column of type follows at its own pace. Every number below is
   a stagger, so adding a fifth line to the headline costs no new delay anywhere.
   ------------------------------------------------------------------------- */

/** Rail, then the type column. The résumé waits for both. */
const RAIL = group({ step: 0.1, delay: 0.2 });
const STORY = group({ step: 0.11, delay: 0.44 });

/** The headline reveals a line at a time — it reads as typesetting, not as a wipe. */
const HEADLINE = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.11 } },
};

/**
 * The first screen is the portrait, not a layout that contains a portrait.
 *
 * One full-viewport photograph, graded and scrimmed in motion.css, with the
 * wordmark and the six routes the header carries above it and the figures below it. Type is set in the
 * serif, in ivory, and on a wide frame overlaps the photograph's quiet left third — the face stays
 * uncovered because the horizontal scrim dies out before the centre. Below 768px the column is the
 * whole frame, so motion.css re-weights those two scrims rather than let the copy compete with the
 * lit shirt (see the note there).
 *
 * Colour comes from `data-surface="dark"` alone: the roles flip for the whole
 * subtree, so nothing in here names a swatch. Motion is Framer-driven, and
 * `data-anim` lets motion.css lift the baked `initial` opacity for
 * visitors without script (see the note in motion.css).
 */
export function Hero() {
  const ref = useRef(null);
  // The photograph trails, the copy leads: the screen separates as it leaves.
  // Pinned to 0 on touch and under reduced motion (see hooks/useParallax).
  const drift = useParallax(ref);
  const mediaY = useTransform(drift, [0, 1], ['0%', '7%']);
  const copyY = useTransform(drift, [0, 1], ['0%', '-5%']);

  return (
    <section
      id="hero"
      ref={ref}
      data-surface="dark"
      className="hero-shell shell-pad relative isolate grid grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden pt-[calc(1.6rem_+_var(--si-top))] pb-[calc(2rem_+_var(--si-bottom))] max-[767px]:pt-[calc(1.15rem_+_var(--si-top))] max-[767px]:pb-[calc(1.5rem_+_var(--si-bottom))] landscape-short:min-h-0"
    >
      <div className="hero-media">
        <motion.div
          data-anim=""
          className="hero-media-inner absolute inset-0"
          variants={WIPE}
          initial="hidden"
          animate="shown"
          style={{ y: mediaY }}
        >
          <picture>
            <source srcSet={profile.webp} type="image/webp" />
            <img
              src={profile.jpg}
              alt={profile.alt}
              width={profile.width}
              height={profile.height}
              fetchPriority="high"
              decoding="async"
              className="hero-img block h-full w-full object-cover"
            />
          </picture>
        </motion.div>
      </div>
      <div className="hero-grade" aria-hidden="true" />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-noise" aria-hidden="true" />

      {/* 1 — the rail: the wordmark, then the five routes the header carries too. */}
      <Container
        as={motion.nav}
        aria-label="Primary"
        variants={RAIL}
        initial="hidden"
        animate="shown"
        className="hero-rail"
      >
        {/* The wordmark is a label, not a route: it would only scroll back to the
           screen the reader is already standing on. */}
        <motion.span
          variants={NUDGE}
          data-anim=""
          className="hero-rail-brand display text-[1.5rem] leading-none tracking-[0.01em] text-on-dark"
        >
          {site.brand}
        </motion.span>
        {/* One `NUDGE` for the whole row: the rail arrives as two movements — the name, then the way
            out — rather than one per label. While this screen fills the viewport the fixed header is
            `visibility: hidden` and leaves the accessibility tree, so this is the page's only
            navigation, and it carries the same six items the header will: the five section routes and
            the résumé. "Primary" keeps the two landmarks apart once the reader is further down, where
            both are in the tree. */}
        <motion.div variants={NUDGE} data-anim="" className="hero-rail-links">
          {navItems.map((link) => (
            <a
              key={link.id}
              href={link.href}
              {...(link.download ? { download: link.download } : {})}
              className="hero-rail-link"
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      </Container>

      {/* 2 — headline, intro, the two actions. One group, three movements. On a frame
          sideways and under 540px tall the column rides just above the bottom edge, which is
          what `landscape-short:pt-[1.1rem]` buys back after `min-h-0` stops forcing 100svh. */}
      <Container
        as={motion.div}
        width="shell"
        style={{ y: copyY }}
        className="relative z-[3] flex items-start pt-[clamp(1.75rem,11vh,7.5rem)] max-[767px]:items-end max-[767px]:pt-[clamp(1.5rem,7vh,3rem)] landscape-short:pt-[1.1rem]"
      >
        <motion.div variants={STORY} initial="hidden" animate="shown" className="min-w-0">
          {/* 50rem is the measure `--text-hero` is sized against: the widest line of
              the headline, "Platforms, Create Content,", holds one line inside it at
              that size, so the four lines break where they are written. */}
          <motion.h1 variants={HEADLINE} className="display text-hero max-w-[min(100%,50rem)] text-on-dark">
            {hero.lines.map((line) => (
              <motion.span key={line} variants={RISE} data-anim="" className="block">
                {line}
              </motion.span>
            ))}
            {/* base.css sets `h1 em` — italic serif, never a colour swap. */}
            <motion.span variants={RISE} data-anim="" className="block">
              <em>{hero.accent}</em>
              {hero.tail}
            </motion.span>
          </motion.h1>

          <motion.p data-anim="" variants={RISE} className="lede-hero measure-hero mt-[clamp(1.15rem,3vh,1.9rem)]">
            {hero.desc}
          </motion.p>

          <motion.div
            data-anim=""
            variants={RISE}
            className="mt-[clamp(1.6rem,4.5vh,2.9rem)] flex flex-wrap items-center gap-x-4 gap-y-3 max-[480px]:flex-col max-[480px]:items-stretch"
          >
            <Button variant="invert" href="#experience">
              {hero.workLabel}
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button variant="ghost" href="#contact">
              {hero.contactLabel}
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      {/* 3 — the figures and the résumé, behind one hairline. */}
      <Container
        width="shell"
        className="relative z-[3] flex flex-wrap items-end justify-between gap-x-[clamp(1.25rem,3vw,3rem)] gap-y-4 border-t border-line pt-[1.35rem]"
      >
        <HeroMetrics />
        <motion.a
          data-anim=""
          {...mountRise(1.05, 12)}
          href={cvUrl}
          /* `download` makes it save instead of opening in the tab, and renames the
             underscored file on disk to something a recruiter will recognise. */
          download={cvFile.filename}
          className="label-caps inline-flex items-center gap-[0.5rem] text-sand no-underline transition-colors duration-300 ease-editorial hover:text-on-dark"
        >
          {cvFile.label}
          <Download size={13} aria-hidden="true" />
        </motion.a>
      </Container>
    </section>
  );
}

export default Hero;
