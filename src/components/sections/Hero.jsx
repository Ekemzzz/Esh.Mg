import { ArrowRight, Download } from 'lucide-react';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import BrandIcon from '../ui/BrandIcon';
import Typewriter from '../ui/Typewriter';
import HeroMetrics from './HeroMetrics';
import ProfileCard from './ProfileCard';
import { hero } from '../../data/site';
import { cvUrl, whatsappUrl } from '../../data/links';

/**
 * Full-height opener: ambient noise + glow layers, the two-line typewriter
 * headline, three CTAs, the count-up metrics and the portrait card.
 *
 * The entrance uses the same staggered `Reveal` cascade as every other block:
 * it keeps the server-rendered markup fully readable (a Framer Motion `initial`
 * would bake `opacity: 0` into the HTML) and inherits the reduced-motion opt-out.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="hero-shell shell-pad relative flex items-center overflow-hidden pt-[calc(var(--nav-h)_+_1.8rem_+_var(--si-top))] pb-[calc(var(--pad-block)_*_0.55)] max-[767px]:min-h-0 max-[767px]:pt-[calc(var(--nav-h)_+_2.2rem_+_var(--si-top))] max-[767px]:pb-14 landscape-short:min-h-0 landscape-short:pt-[calc(var(--nav-h)_+_1.6rem_+_var(--si-top))] landscape-short:pb-10"
    >
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-glow2" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-[1280px] items-center gap-[clamp(2rem,4.5vw,4.5rem)] max-[960px]:flex-col max-[960px]:text-center">
        <div className="min-w-0 flex-1">
          <Reveal
            as="h1"
            className="text-hero mb-[1.4rem] leading-[1.05] font-extrabold tracking-[-0.025em] max-[480px]:text-hero-sm landscape-short:text-[clamp(2rem,9vh,3.2rem)]"
          >
            <Typewriter line1={hero.line1} line2={hero.line2} />
          </Reveal>

          <Reveal
            as="p"
            className="text-lead text-muted mb-[2.4rem] max-w-[520px] font-medium leading-[1.85] max-[960px]:mx-auto max-[480px]:mb-[1.8rem] max-[480px]:text-base max-[480px]:leading-[1.7] landscape-short:mb-6 landscape-short:leading-[1.65]"
          >
            {hero.desc}
          </Reveal>

          <Reveal className="flex flex-wrap gap-4 max-[960px]:justify-center max-[480px]:w-full max-[480px]:flex-col max-[480px]:gap-[0.8rem]">
            <Button href="#work">
              {hero.workLabel}
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button variant="outline" href={whatsappUrl} external>
              <BrandIcon name="whatsapp" size={16} />
              {hero.contactLabel}
            </Button>
            <Button variant="outline" href={cvUrl} external>
              <Download size={16} aria-hidden="true" />
              {hero.cvLabel}
            </Button>
          </Reveal>

          <HeroMetrics />
        </div>

        <div className="hero-bloom relative min-w-0 max-[960px]:w-full max-[960px]:basis-auto basis-[clamp(260px,32vw,400px)] grow-0">
          <ProfileCard />
        </div>
      </div>
    </section>
  );
}

export default Hero;
