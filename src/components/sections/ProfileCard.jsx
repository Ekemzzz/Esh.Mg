import { profile } from '../../data/galleries';
import { site } from '../../data/site';

/**
 * The portrait card — the page's LCP element. It carries explicit dimensions
 * from the generated manifest (the legacy `<img>` had none, so the card
 * reflowed as the photo decoded) and a WebP source with a JPEG fallback.
 */
export function ProfileCard() {
  return (
    <div className="animate-halo group relative z-[1] mx-auto w-[min(400px,100%)] overflow-hidden frame transition-[transform,border-color,box-shadow] duration-[450ms] ease-editorial hover:-translate-y-1 hover:border-line-hover hover:shadow-lift hover:[animation-play-state:paused] reduce:animate-none">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-[2] h-px bg-sand"
      />
      <div className="relative aspect-[400/440] overflow-hidden">
        <picture>
          <source srcSet={profile.webp} type="image/webp" />
          <img
            src={profile.jpg}
            alt={profile.alt}
            width={profile.width}
            height={profile.height}
            fetchPriority="high"
            decoding="async"
            className="block h-full w-full object-cover object-[center_20%] transition-transform duration-[400ms] ease-editorial group-hover:scale-105"
          />
        </picture>
        <div className="photo-scrim absolute inset-x-0 bottom-0 px-[1.4rem] pb-[1.25rem] pt-[2.5rem] text-center">
          <p className="display text-display-5 mb-[0.4rem] text-on-dark">{site.name}</p>
          <p className="label-caps text-sand">{site.role}</p>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
