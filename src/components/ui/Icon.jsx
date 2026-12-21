import { Briefcase, Clock, Languages, MapPin } from 'lucide-react';

/**
 * The About info rows store their glyph as a string in src/data/site.js, so the
 * lookup is an explicit map rather than a dynamic import of all of lucide-react.
 */
const ICONS = { MapPin, Briefcase, Languages, Clock };

export function Icon({ name, size = 18, className = '', ...rest }) {
  const Glyph = ICONS[name];
  if (!Glyph) return null;
  return <Glyph size={size} className={className} aria-hidden="true" {...rest} />;
}

export default Icon;
