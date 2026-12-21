import { profile } from '../../data/galleries';
import { site } from '../../data/site';

/**
 * The portrait card — the page's LCP element. It carries explicit dimensions
 * from the generated manifest (the legacy `<img>` had none, so the card
 * reflowed as the photo decoded) and a WebP source with a JPEG fallback.
 */
export function ProfileCard() {
  return (
    <div className="animate-card-glow group relative z-[1] mx-auto w-[min(400px,100%)] overflow-hidden rounded-[24px] border border-line-strong bg-surface transition-[transform,border-color,box-shadow] duration-[250ms] hover:-translate-y-1 hover:border-line-hover hover:shadow-[0_18px_40px_rgba(3,9,20,0.5),0_0_30px_6px_rgba(79,139,255,0.35)] hover:[animation-play-state:paused] reduce:animate-none">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-[2] h-[3px] bg-linear-to-r from-accent via-mint to-rose"
      />
      <div className="relative aspect-[400/440] overflow-hidden rounded-[24px]">
        <picture>
          <source srcSet={profile.webp} type="image/webp" />
          <img
            src={profile.jpg}
            alt={profile.alt}
            width={profile.width}
            height={profile.height}
            fetchPriority="high"
            decoding="async"
            className="block h-full w-full object-cover object-[center_20%] transition-transform duration-[400ms] ease-out group-hover:scale-105"
          />
        </picture>
        <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(5,8,15,0.97)_0%,rgba(5,8,15,0.7)_55%,transparent_100%)] px-[1.4rem] pb-[1.2rem] pt-[2.5rem] text-center">
          <p className="mb-[3px] text-[1.2rem] font-extrabold">{site.name}</p>
          <p className="text-[0.78rem] text-muted">{site.role}</p>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
