import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import Container from '../ui/Container';
import ContentCard from './ContentCard';
import GalleryTrigger from '../gallery/GalleryTrigger';
import { contentCards, galleries } from '../../data/galleries';
import { contentSection } from '../../data/site';

/**
 * Six captioned tiles plus the three "view all" triggers. The tiles and the trigger
 * previews are the only gallery images that mount on page load; the 105 thumbs render
 * on demand inside GalleryModal, which is the same saving the legacy `<template>` gave.
 */
export function ContentShowcase({ onOpenLightbox, onOpenGallery }) {
  return (
    <section id="content" aria-labelledby="content-heading" className="section-pad">
      <Container>
        <SectionHeading
          headingId="content-heading"
          lead={contentSection.titleLead}
          accent={contentSection.titleAccent}
          tail={contentSection.titleTail}
          sub={contentSection.sub}
        />

        <div className="section-flow grid grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-[clamp(1rem,2.2vw,1.4rem)] min-[992px]:grid-cols-[repeat(3,minmax(0,1fr))] min-[992px]:gap-[1.8rem] max-[767px]:mt-8 max-[767px]:gap-7">
          {contentCards.map((card) => (
            <ContentCard key={card.slug} {...card} onOpen={onOpenLightbox} />
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col gap-4">
          {galleries.map((gallery) => (
            <GalleryTrigger key={gallery.id} gallery={gallery} onOpen={onOpenGallery} />
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

export default ContentShowcase;
