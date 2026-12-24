import Container from '../ui/Container';
import { EnterGroup, EnterItem } from '../ui/Enter';
import SectionHeading from '../ui/SectionHeading';
import GalleryTrigger from '../gallery/GalleryTrigger';
import { galleries } from '../../data/galleries';
import { contentSection } from '../../data/site';

/**
 * The archive: the three galleries that hold all 105 exported files.
 *
 * The six captioned plates that used to open this section are gone, so the trigger
 * previews are the only gallery images mounting on page load — the 105 thumbs still
 * render on demand inside GalleryModal, which is the same saving the legacy
 * `<template>` gave. The plates' files are not lost: every one of the six is also an
 * item in a gallery below, and all six still mount inside a project spread — five in
 * LAOS Network's, one in Cere Network's.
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
      </Container>
    </section>
  );
}

export default ContentShowcase;
