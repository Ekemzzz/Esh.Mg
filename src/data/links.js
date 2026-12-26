/** Every external destination on the site, exactly as linked in the legacy page. */
export const email = 'ekemini456@gmail.com';
export const phone = '+234 906 628 7219';
export const whatsappUrl = 'https://wa.me/2349066287219';
export const cvUrl = '/cv/eshiet-ekemini-cv.pdf';

/**
 * wa.me resolves through api.whatsapp.com and carries the `?text=` value across the
 * redirect, so the chat opens with the first line already written. Verified against the
 * live redirect rather than assumed. Composed once, because the WhatsApp channel row is its
 * only consumer: the line of copy that used to point at that prefilled opening sentence was
 * deleted with the block under the channels, so the href is now the only place the sentence
 * exists on the page.
 */
const whatsappIntro = 'Hello Eshiet — I have a project I would like to talk about.';
export const whatsappHref = `${whatsappUrl}?text=${encodeURIComponent(whatsappIntro)}`;

export const socials = {
  linkedin: 'https://www.linkedin.com/in/ekemini-eshiet-864910336',
  x: 'https://x.com/ekemini58110',
  facebook: 'https://www.facebook.com/share/17Dq5vcWXr/',
  /* Kept although the footer row no longer carries the mark: this table is the register of handles,
     and `website` beside it has stood unread for the same reason. */
  discord: 'https://discord.gg/8xXamzQ3',
  telegram: 'https://t.me/Kemieshiett',
  github: 'https://github.com/Ekemzzz',
  website: 'https://moderator-website.vercel.app',
};

/**
 * The four channels the Hire Me section offers, in the order a visitor would use them.
 * Each row prints the *value* (an address, a number, a handle) rather than just a brand
 * name, so it can be read off the screen or copied without opening the link first. The row
 * itself is the link and the value names the destination, so nothing carries a separate
 * word for the click any more — the four labels that used to sit at the right-hand end of
 * the rows (Compose, Open chat, View profile) went out with the `action` field they read.
 */
export const contactChannels = [
  {
    id: 'email',
    label: 'Email',
    brand: 'mail',
    value: email,
    href: `mailto:${email}`,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    brand: 'whatsapp',
    value: phone,
    href: whatsappHref,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    brand: 'linkedin',
    value: 'Eshiet Ekemini',
    href: socials.linkedin,
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    brand: 'x',
    value: `@${socials.x.split('/').pop()}`,
    href: socials.x,
  },
];

/** Footer social row — five icons with accessible names. */
export const footerSocials = [
  { label: 'LinkedIn', brand: 'linkedin', href: socials.linkedin },
  { label: 'X / Twitter', brand: 'x', href: socials.x },
  { label: 'Facebook', brand: 'facebook', href: socials.facebook },
  { label: 'Telegram', brand: 'telegram', href: socials.telegram },
  { label: 'GitHub', brand: 'github', href: socials.github },
];
