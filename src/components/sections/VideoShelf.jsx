import { Play } from 'lucide-react';
import BrandIcon from '../ui/BrandIcon';
import { platformNames } from '../../data/videoShelves';

/** Two-digit numerals, so 4 clips and 5 clips index the same way. */
const pad = (n) => String(n).padStart(2, '0');

/**
 * One video category, printed in full.
 *
 * It is not a `GalleryTrigger`: nothing here opens a modal, because there is nothing to
 * enlarge. The seventeen clips are posts living on Facebook, TikTok and Instagram, and the
 * archive holds no exported copies of them, so the honest control is a link that says where
 * it goes and hands the visitor to the platform that can actually play it. Adding an embed
 * would have meant a third-party script per platform and a frame each of them can close.
 *
 * The tiles carry no image — the suite pins the page at twelve `<img>`, all of them gallery
 * previews — so the frame is the label: an index numeral, the platform's own glyph, and the
 * play mark that says a clip, not a picture, sits behind the link.
 *
 * It renders no wrapper of its own: the archive mounts each shelf in its own `<Enter>`, which
 * carries `data-shelf`, so a block taller than the viewport is revealed a category at a time
 * instead of dragging its last row in off-screen.
 */
export function VideoShelf({ shelf }) {
  const total = shelf.items.length;

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-[0.9rem] gap-y-[0.2rem]">
        <h3 className="display min-w-0 text-[1.35rem] text-ink [overflow-wrap:anywhere]">
          {shelf.name}
          <span
            aria-hidden="true"
            className="font-sans ml-[0.45rem] inline-block rounded-pill bg-solid px-[9px] py-[2px] align-middle text-label-xs text-on-dark"
          >
            {total}
          </span>
        </h3>
        <span className="text-small text-muted">{shelf.line}</span>
      </div>

      <ul className="mt-[0.85rem] grid grid-cols-[repeat(auto-fill,minmax(min(100%,clamp(132px,15vw,186px)),1fr))] gap-[clamp(0.45rem,1.2vw,0.7rem)]">
        {shelf.items.map((item, index) => {
          const platform = platformNames[item.platform];

          return (
            <li key={item.url}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener"
                aria-label={`${shelf.name} clip ${pad(index + 1)} of ${pad(total)} — watch on ${platform}, opens in a new tab`}
                className="group panel flex aspect-video flex-col justify-between p-[clamp(0.5rem,1.3vw,0.8rem)] no-underline transition-[border-color,transform] duration-[250ms] ease-editorial hover:-translate-y-[3px] hover:border-accent"
              >
                <span className="flex items-start justify-between gap-[0.4rem]">
                  <span aria-hidden="true" className="index-numeral text-[1.15rem]">
                    {pad(index + 1)}
                  </span>
                  <BrandIcon
                    name={item.platform}
                    size={14}
                    className="shrink-0 text-muted transition-colors duration-[250ms] ease-editorial group-hover:text-accent"
                  />
                </span>

                <span className="flex min-w-0 items-center gap-[0.35rem]">
                  <Play
                    aria-hidden="true"
                    size={12}
                    className="shrink-0 text-accent transition-transform duration-[250ms] ease-editorial group-hover:translate-x-[2px]"
                  />
                  <span className="label-caps truncate text-muted transition-colors duration-[250ms] ease-editorial group-hover:text-ink">
                    {platform}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default VideoShelf;
