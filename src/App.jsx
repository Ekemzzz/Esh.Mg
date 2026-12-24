import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';

import SkipLink from './components/layout/SkipLink';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollButtons from './components/layout/ScrollButtons';
import HireMeSticky from './components/layout/HireMeSticky';

import { CursorLayer, Spotlight } from './components/fx/CursorLayer';
import FilmGrain from './components/fx/FilmGrain';

import Hero from './components/sections/Hero';
import SkillsMarquee from './components/sections/SkillsMarquee';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Experience from './components/experience/Experience';
import Work from './components/sections/Work';
import ContentShowcase from './components/sections/ContentShowcase';
import CaseStudies from './components/cases/CaseStudies';
import ImpactNumbers from './components/sections/ImpactNumbers';
import Tools from './components/sections/Tools';
import Testimonials from './components/sections/Testimonials';
import CV from './components/sections/CV';
import Contact from './components/sections/Contact';

import GalleryModal from './components/gallery/GalleryModal';
import Lightbox from './components/gallery/Lightbox';
import ProjectDetail from './components/portfolio/ProjectDetail';

import { galleries, lightboxItems } from './data/galleries';
import { projects, projectsIn } from './data/projects';
import { navLinks } from './data/site';
import { DUR, EASE } from './utils/motion';
import { useScrollSpy } from './hooks/useScrollSpy';

/** Stable identity for the spy so its observer is not rebuilt every render. One item can
 *  cover more than one section — Work spans the experience timeline and the portfolio. */
const SPY_IDS = navLinks.flatMap((link) => link.spy ?? [link.id]);

/**
 * The hero owns the first screen outright, so the shared chrome stands down for
 * it: the site nav, the hire pill and the scroll shortcuts all wait until there
 * is something else in view. Before the observer has reported anything, the top
 * of the document is the hero.
 */
const isOverHero = (activeId) => activeId == null || activeId === 'hero';

/**
 * One page, one scroll — no router. The four overlays are driven from here so the
 * Escape key can keep the legacy priority chain: nav panel, then lightbox, then the
 * project spread, then whichever gallery modal is open. Only one gallery modal can be
 * open at a time, which is also how the legacy `.laos-modal` ids behaved in practice.
 *
 * The portfolio filter lives here rather than in `Work` for the same reason: the
 * spread opened from a tile steps through *the filtered result set*, so the overlay
 * and the grid have to agree on one piece of state.
 *
 * `MotionConfig reducedMotion="user"` extends the legacy opt-out to every Framer
 * Motion transition: opacity still fades, transforms stop — including gestures and
 * the nav's `layoutId` underline, which motion-dom drops to an instant change.
 *
 * The `transition` below is the tree's floor, not its rule: a component that names
 * its own transition *replaces* this one (Framer only merges when the child passes
 * `inherit: true`), which is why every component in the system spells `ease: EASE`
 * itself rather than relying on it. It is here so that a future element which
 * forgets a number still moves on the same curve at the same tempo.
 */
export function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [galleryId, setGalleryId] = useState(null);
  const [filter, setFilter] = useState(null);
  const [projectId, setProjectId] = useState(null);
  const activeId = useScrollSpy(SPY_IDS);
  const overHero = isOverHero(activeId);

  const gallery = galleries.find((item) => item.id === galleryId) || null;

  /* The spread steps through the current filter, falling back to the full index if a
     project is somehow open while the filter no longer contains it. */
  const scope = useMemo(() => (filter ? projectsIn(filter) : projects), [filter]);
  const project = projectId ? projects.find((item) => item.id === projectId) ?? null : null;
  const detailScope = project && scope.some((item) => item.id === project.id) ? scope : projects;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const stepLightbox = useCallback(
    (delta) =>
      setLightboxIndex((current) =>
        current == null ? current : (current + delta + lightboxItems.length) % lightboxItems.length,
      ),
    [],
  );
  const openGallery = useCallback((id) => setGalleryId(id), []);
  const closeGallery = useCallback(() => setGalleryId(null), []);

  const openProject = useCallback((id) => setProjectId(id), []);
  const closeProject = useCallback(() => setProjectId(null), []);
  const stepProject = useCallback(
    (delta) =>
      setProjectId((current) => {
        if (current == null) return current;
        const list = detailScope.some((item) => item.id === current) ? detailScope : projects;
        const at = list.findIndex((item) => item.id === current);
        if (at < 0) return current;
        return list[(at + delta + list.length) % list.length].id;
      }),
    [detailScope],
  );
  /** A case study hands off to its archive: one overlay at a time, never stacked. */
  const openArchive = useCallback((id) => {
    setProjectId(null);
    setGalleryId(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && navOpen) {
        setNavOpen(false);
        return;
      }
      if (lightboxIndex != null) {
        if (event.key === 'Escape') closeLightbox();
        else if (event.key === 'ArrowLeft') stepLightbox(-1);
        else if (event.key === 'ArrowRight') stepLightbox(1);
        return;
      }
      if (event.key === 'Escape' && projectId) {
        closeProject();
        return;
      }
      if (event.key === 'Escape' && galleryId) closeGallery();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    navOpen,
    lightboxIndex,
    galleryId,
    projectId,
    closeLightbox,
    stepLightbox,
    closeProject,
    closeGallery,
  ]);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: DUR.enter, ease: EASE }}>
      <SkipLink />
      <FilmGrain />
      <Spotlight />
      <CursorLayer />

      <Navbar
        activeId={activeId}
        open={navOpen}
        overHero={overHero}
        onOpen={() => setNavOpen(true)}
        onClose={() => setNavOpen(false)}
      />

      {/* tabIndex lets the skip link actually move focus, not just the scroll position. */}
      <main id="main" tabIndex={-1}>
        <Hero />
        <SkillsMarquee />
        <About />
        <Services />
        {/* Services says what I do; Experience says where it was done. */}
        <Experience onOpenProject={openProject} />
        <Work filter={filter} onFilterChange={setFilter} onOpen={openProject} />
        <ContentShowcase onOpenLightbox={setLightboxIndex} onOpenGallery={openGallery} />
        {/* The written cases sit between the archive and the numbers: evidence first,
            then the count-up band, so nothing on the dark band stands alone. */}
        <CaseStudies onOpenProject={openProject} onOpenGallery={openGallery} />
        <ImpactNumbers />
        <Tools />
        <Testimonials />
        <CV />
        <Contact />
      </main>

      <Footer />

      <ScrollButtons overHero={overHero} />
      <HireMeSticky overHero={overHero} />

      <GalleryModal
        gallery={gallery}
        onClose={closeGallery}
        onZoom={setLightboxIndex}
        suspended={lightboxIndex != null}
      />
      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={closeLightbox}
        onStep={stepLightbox}
      />
      <ProjectDetail
        project={project}
        onClose={closeProject}
        onStep={stepProject}
        onZoom={setLightboxIndex}
        onOpenArchive={openArchive}
        suspended={lightboxIndex != null}
      />
    </MotionConfig>
  );
}

export default App;
