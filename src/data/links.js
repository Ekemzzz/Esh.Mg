/** Every external destination on the site, exactly as linked in the legacy page. */
export const email = 'ekemini456@gmail.com';
export const phone = '+234 906 628 7219';
export const whatsappUrl = 'https://wa.me/2349066287219';
export const cvUrl = '/cv/eshiet-ekemini-cv.pdf';

export const socials = {
  linkedin: 'https://www.linkedin.com/in/ekemini-eshiet-864910336',
  x: 'https://x.com/ekemini58110',
  facebook: 'https://www.facebook.com/share/17Dq5vcWXr/',
  discord: 'https://discord.gg/8xXamzQ3',
  telegram: 'https://t.me/Kemieshiett',
  github: 'https://github.com/Ekemzzz',
  website: 'https://moderator-website.vercel.app',
};

/** Contact section channels — order and labels match the legacy markup. */
export const channels = [
  { label: 'Email', brand: 'mail', href: `mailto:${email}` },
  { label: 'LinkedIn', brand: 'linkedin', href: socials.linkedin },
  { label: 'X/Twitter', brand: 'x', href: socials.x },
  { label: 'Discord', brand: 'discord', href: socials.discord },
  { label: 'WhatsApp', brand: 'whatsapp', href: whatsappUrl },
  { label: 'Website', brand: 'globe', href: socials.website },
];

/** Footer social row — six icons with accessible names. */
export const footerSocials = [
  { label: 'LinkedIn', brand: 'linkedin', href: socials.linkedin },
  { label: 'X / Twitter', brand: 'x', href: socials.x },
  { label: 'Facebook', brand: 'facebook', href: socials.facebook },
  { label: 'Discord', brand: 'discord', href: socials.discord },
  { label: 'Telegram', brand: 'telegram', href: socials.telegram },
  { label: 'GitHub', brand: 'github', href: socials.github },
];
