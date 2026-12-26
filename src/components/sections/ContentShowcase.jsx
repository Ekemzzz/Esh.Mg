import Container from '../ui/Container';
import { EnterGroup, EnterItem, default as Enter } from '../ui/Enter';
import SectionHeading from '../ui/SectionHeading';
import GalleryTrigger from '../gallery/GalleryTrigger';
import VideoShelf from './VideoShelf';
import { galleries } from '../../data/galleries';
import { videoIntro, videoShelves } from '../../data/videoShelves';
import { contentSection } from '../../data/site';

/**
 * The archive: the three galleries that hold all 105 exported files, then the four
 * categories of clips that were never files.
 *
 * The six captioned plates that used to open this section are gone, so the trigger
 * previews are the only gallery images mounting on page load — the 105 thumbs still
 * render on demand inside GalleryModal, which is the same saving the legacy
 * `<template>` gave. The plates' files are not lost: every one of the six is also an
 * item in a gallery below, and all six still mount inside a project spread — five in
 * LAOS Network's, one in Cere Network's.
 *
 * The shelves below them are not a fourth gallery: they open no modal because there is
 * nothing to enlarge. Each clip is a post on Facebook, TikTok or Instagram, so each
 * shelf prints its links in the open and hands the visitor to the platform. One `<Enter>`
 * per shelf, not a shared group — four categories of tiles run taller than a screen, and a
 * group this long would reveal its last row off-screen.
 */
export function ContentShowcase({ onOpenGallery }) {
  return (
    /* The top pad is the one gap between the timeline and the archive — the experience section
       pays nothing at its foot — and it stops short of a full `--pad-block`, because this boundary
       is a continuation of the same argument rather than a fresh chapter. */
    <section id="content" aria-labelledby="content-heading" className="section-pad pt-[clamp(4.5rem,8vw,7rem)]">
      <Container>
        <SectionHeading
          headingId="content-heading"
          lead={contentSection.titleLead}
          accent={contentSection.titleAccent}
          tail={contentSection.titleTail}
          sub={contentSection.sub}
        />

        {/* With the plates gone, the archives are the section — one decision still
            arriving as one group, top to bottom. */}
        <EnterGroup as="div" step={0.1} delay={0.05} className="mt-[2.2rem] flex flex-col gap-4 max-[767px]:mt-8">
          {galleries.map((gallery) => (
            <EnterItem as="div" key={gallery.id}>
              <GalleryTrigger gallery={gallery} onOpen={onOpenGallery} />
            </EnterItem>
          ))}
        </EnterGroup>

        <div className="mt-[2.4rem] border-t border-line pt-[1.5rem] max-[767px]:mt-8">
          <Enter as="p" className="eyebrow">{videoIntro.label}</Enter>
          <Enter as="p" delay={0.06} className="mt-[0.25rem] text-small text-muted">
            {videoIntro.line}
          </Enter>

          <div className="mt-[1.5rem] flex flex-col gap-[1.6rem]">
            {videoShelves.map((shelf) => (
              <Enter as="div" key={shelf.id} data-shelf={shelf.id} amount={0.12}>
                <VideoShelf shelf={shelf} />
              </Enter>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ContentShowcase;
