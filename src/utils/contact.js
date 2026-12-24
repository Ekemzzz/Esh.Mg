import { formFields, otherServiceValue, serviceLabels, serviceOptions } from '../data/contact.js';
import { email } from '../data/links.js';

/**
 * The contact form's rules, as pure functions.
 *
 * Everything that decides *what the form should say* lives here rather than inside the
 * component, for two reasons. The first is honesty: the same `fieldError` runs whether the
 * visitor types into the box or `npm run smoke` calls it directly, so the validation cannot
 * be decorative on one side of that line. The second is that a mailto-only form has no
 * server to test against — the composed draft is the deliverable, and this is the only
 * place it is written.
 */

const FIELD = new Map(formFields.map((field) => [field.name, field]));
const OPTION = new Set(serviceOptions.map((option) => option.value));

/**
 * Pragmatic, not RFC 5322: an address must have something before one `@`, something after
 * it, and a dot in the domain. Its whole job is to catch `john@gmail` before it costs a
 * day of silence, and a stricter grammar rejects real addresses.
 */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export const isBlank = (value) => String(value ?? '').trim() === '';

const clean = (value) => String(value ?? '').trim();

/** The one message a field should show, or `null` when the field is satisfied. */
export function fieldError(name, value) {
  const field = FIELD.get(name);
  if (!field) return null;

  const text = clean(value);
  const errors = field.errors ?? {};

  if (!text) return field.required ? errors.required ?? null : null;
  if (field.type === 'email' && !EMAIL_RE.test(text)) return errors.format ?? null;
  /* A select can only be wrong by holding something the list never offered — typing is
     not possible, so an unexpected value means the data changed under the visitor. */
  if (field.type === 'select' && !OPTION.has(text)) return errors.unknown ?? errors.required ?? null;
  if (field.min && text.length < field.min) return errors.short ?? null;
  return null;
}

/**
 * All five fields at once, plus the two things the component needs to act on: `first`
 * (where to move focus) and `count` (how to word the summary).
 */
export function validateAll(values) {
  const errors = {};
  formFields.forEach((field) => {
    const message = fieldError(field.name, values[field.name]);
    if (message) errors[field.name] = message;
  });
  const failed = Object.keys(errors);
  return {
    errors,
    failed,
    count: failed.length,
    ok: failed.length === 0,
    first: formFields.find((field) => errors[field.name])?.name ?? null,
  };
}

/** `n` fields need attention / 1 field needs attention — from the data, not a template. */
export function failedSummary(count, copy) {
  return (count === 1 ? copy.count : copy.countPlural).replace('%n', String(count));
}

/**
 * The email itself: the description leads because that is what gets read, and the four
 * short answers follow as a signature block so nothing has to be parsed out of a paragraph.
 * `—` stands for a value the visitor never gave, which is only reachable through the
 * fallback path — validation refuses to compose an incomplete brief.
 *
 * The `Something else` answer carries the words typed under it (`Service required: Something
 * else — a launch campaign`), because a hatch with no description behind it tells me nothing.
 * That note belongs to the hatch alone: choose a real discipline afterwards and the typed
 * words are dropped rather than sent as a contradiction.
 */
export function draftFor(values = {}) {
  const name = clean(values.name);
  const replyTo = clean(values.email);
  const company = clean(values.company);
  const chosen = clean(values.service);
  const service = serviceLabels.get(chosen) ?? null;
  const isOther = chosen === otherServiceValue;
  const note = isOther ? clean(values.serviceNote) : '';
  const answer = service ? [service, note].filter(Boolean).join(' — ') : null;
  const brief = clean(values.message);

  const subject = [
    service && !isOther ? service : 'Project enquiry',
    company || name || 'from the portfolio',
  ].join(' — ');

  const body = [
    brief,
    '',
    '—',
    `Name: ${name || '—'}`,
    `Email: ${replyTo || '—'}`,
    `Company or brand: ${company || '—'}`,
    `Service required: ${answer || '—'}`,
    '',
    'Sent from the Esh.Mg portfolio.',
  ].join('\r\n');

  return { to: email, subject, body, replyTo };
}

/**
 * encodeURIComponent leaves `'`, `(`, `)`, `!`, `*` and `~` alone, all of which are legal in
 * a query, and escapes everything that would end the attribute — quotes, `&`, `#`, spaces
 * and the CRLFs the body is joined with.
 */
export function mailtoFor(values) {
  const { to, subject, body } = draftFor(values);
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
