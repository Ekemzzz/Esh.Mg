/**
 * Testimonials — 2 cards, quotes verbatim from the pre-migration page, unchanged in
 * wording. `avatar` selects the disc variant, keyed in sections/TestimonialCard.jsx;
 * the `c` tone has no user since the third quote came off the band.
 *
 * `project` is what each person is speaking about, and it is the link out of the quote
 * into the case file for that engagement. The band used to carry a third quote, from the
 * Dexari product lead, and a line under the cards naming whose words these were; both are
 * gone, and the sentence under the heading is all the framing the section has now.
 */
export const testimonials = [
  {
    quote: 'E.k didn\'t just moderate our Discord and Telegram communities, he brought them to life. His memes and content always matched our vision, he coordinated our Zealy campaign flawlessly, and the games and polls he introduced made the community more active, interactive, and lively than ever.',
    name: 'Alun Evans',
    role: 'CEO, LAOS Network',
    initials: 'AE',
    avatar: 'a',
    project: 'laos-network',
  },
  {
    quote: 'E.k did an excellent job managing our community. He consistently created engaging content, initiated meaningful conversations, and organized challenges that significantly increased community participation. His creativity, consistency, and ability to keep members engaged made a noticeable difference in the growth and activity of the community.',
    name: 'Emmanuel Patrick',
    role: 'CEO, Chaindustry',
    initials: 'E',
    avatar: 'b',
    project: 'chaindustry',
  },
];

/** Kept for `TestimonialCard`, which still renders the hand-off chip when a dossier exists to
 *  link; the written-case section was deleted from the page, so nothing passes it today. */
export const testimonialCaseLink = 'Read the case file';

export const testimonialStars = 5;
export const testimonialMark = '"';
