import Container from '../ui/Container';
import Enter, { EnterGroup, EnterItem } from '../ui/Enter';
import SectionHeading from '../ui/SectionHeading';
import ContentCard from './ContentCard';
import GalleryTrigger from '../gallery/GalleryTrigger';
import { contentCards, galleries } from '../../data/galleries';
import { projects } from '../../data/projects';
import { contentSection } from '../../data/site';

/**
 * Six plates, six different sizes.
 *
 * The same twelve-column thinking as the project index, mirrored: 5+7, 8+4, 6+6, so
 * each row is a spread rather than a slot in a grid. Two of the six positions are
 * wide enough that a 320px thumbnail would upscale — those pull the full-size
 * derivative, except for the animated piece, whose full-size file is a 2.4 MB GIF and
 * therefore stays a thumbnail until somebody asks to see it.
 */
const MOSAIC = [
  { span: 'min-[992px]:col-span-5', frame: 'aspect-square min-[992px]:aspect-[4/5]', heavy: false },
  { span: 'min-[992px]:col-span-7', frame: 'aspect-square min-[992px]:aspect-[4/3]', heavy: true },
  { span: 'min-[992px]:col-span-8', frame: 'aspect-square min-[992px]:aspect-[16/10]', heavy: true },
  { span: 'min-[992px]:col-span-4', frame: 'aspect-[4/5] min-[992px]:aspect-[3/4]', heavy: false },
  { span: 'min-[992px]:col-span-6', frame: 'aspect-[4/3] min-[992px]:aspect-[5/4]', heavy: false },
  { span: 'min-[992px]:col-span-6', frame: 'aspect-[4/3] min-[992px]:aspect-square', heavy: false },
];

/** Which case study a piece was made for, read back out of the portfolio index. */
const OWNER = new Map();
for (const project of projects) {
  for (const item of project.media) {
    if (item && !OWNER.has(item.slug)) OWNER.set(item.slug, project.name);
  }
}

/**
 * The archive half of the portfolio: six captioned plates, then the three galleries
 * that hold the other 99 files. The plates and the trigger previews are the only
 * gallery images that mount on page load; the 105 thumbs render on demand inside
 * GalleryModal, which is the same saving the legacy `<template>` gave.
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

        <div className="section-flow mt-[2.2rem] grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.4rem,2.4vw,2rem)] gap-y-[2.6rem] min-[620px]:grid-cols-[repeat(2,minmax(0,1fr))] min-[992px]:grid-cols-[repeat(12,minmax(0,1fr))] min-[992px]:gap-x-[clamp(1.6rem,2.2vw,2.1rem)] max-[767px]:mt-8 max-[767px]:gap-y-7">
          {contentCards.map((card, index) => {
            const entry = MOSAIC[index % MOSAIC.length];
            return (
              <ContentCard
                key={card.slug}
                {...card}
                index={index}
                span={entry.span}
                frame={entry.frame}
                size={entry.heavy && !card.animated ? 'full' : 'thumb'}
                project={OWNER.get(card.slug) ?? null}
                onOpen={onOpenLightbox}
              />
            );
          })}
        </div>

        <Enter as="p" className="mt-[2.8rem] max-w-[62ch] border-t border-line pt-[1.4rem] text-body-sm text-muted">
          {contentSection.archiveLead}
        </Enter>

        {/* The three galleries are one decision — "there is more where that came
            from" — so they arrive as one group, top to bottom. */}
        <EnterGroup as="div" step={0.1} delay={0.05} className="mt-[1.2rem] flex flex-col gap-4">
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
