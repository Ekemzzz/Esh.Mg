import { useCallback, useEffect, useState } from 'react';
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
import Work from './components/sections/Work';
import ContentShowcase from './components/sections/ContentShowcase';
import ImpactNumbers from './components/sections/ImpactNumbers';
import Tools from './components/sections/Tools';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';

import GalleryModal from './components/gallery/GalleryModal';
import Lightbox from './components/gallery/Lightbox';

import { galleries, lightboxItems } from './data/galleries';
import { navLinks } from './data/site';
import { useScrollSpy } from './hooks/useScrollSpy';

/** Stable identity for the spy so its observer is not rebuilt every render. */
const SPY_IDS = navLinks.map((link) => link.id);

/**
 * One page, one scroll — no router. The three overlays are driven from here so the
 * Escape key can keep the legacy priority chain: nav panel, then lightbox, then
 * whichever gallery modal is open. Only one gallery modal can be open at a time,
 * which is also how the legacy `.laos-modal` ids behaved in practice.
 *
 * `MotionConfig reducedMotion="user"` extends the legacy opt-out to every Framer
 * Motion transition: opacity still fades, transforms stop.
 */
export function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [galleryId, setGalleryId] = useState(null);
  const activeId = useScrollSpy(SPY_IDS);

  const gallery = galleries.find((item) => item.id === galleryId) || null;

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
      if (event.key === 'Escape' && galleryId) closeGallery();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navOpen, lightboxIndex, galleryId, closeLightbox, stepLightbox, closeGallery]);

  return (
    <MotionConfig reducedMotion="user">
      <SkipLink />
      <FilmGrain />
      <Spotlight />
      <CursorLayer />

      <Navbar
        activeId={activeId}
        open={navOpen}
        onOpen={() => setNavOpen(true)}
        onClose={() => setNavOpen(false)}
      />

      {/* tabIndex lets the skip link actually move focus, not just the scroll position. */}
      <main id="main" tabIndex={-1}>
        <Hero />
        <SkillsMarquee />
        <About />
        <Services />
        <Work />
        <ContentShowcase onOpenLightbox={setLightboxIndex} onOpenGallery={openGallery} />
        <ImpactNumbers />
        <Tools />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <ScrollButtons />
      <HireMeSticky />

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
    </MotionConfig>
  );
}

export default App;
