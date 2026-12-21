import { skills } from '../../data/site';

/**
 * Infinite skill strip. The list is rendered twice and the track slides -50%,
 * which is what made the legacy loop seamless; the duplicate is hidden from
 * assistive tech. The animation pauses on hover and stops entirely under
 * `prefers-reduced-motion` (see motion.css).
 */
export function SkillsMarquee({ items = skills }) {
  return (
    <div className="marquee-strip" role="group" aria-label="Skills marquee">
      <div className="marquee-track">
        {[0, 1].map((pass) => (
          <div className="marquee-group" key={pass} aria-hidden={pass === 1 ? 'true' : undefined}>
            {items.map((skill, index) => (
              <span className="marquee-item" key={`${pass}-${skill}-${index}`}>
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillsMarquee;
