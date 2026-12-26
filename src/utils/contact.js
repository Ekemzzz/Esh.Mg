import {
  formEndpointHref,
  formEndpointId,
  formFields,
  otherServiceValue,
  serviceLabels,
  serviceOptions,
} from '../data/contact.js';
import { email } from '../data/links.js';

/**
 * The contact form's rules, as pure functions.
 *
 * Everything that decides *what the form should say* lives here rather than inside the
 * component, for two reasons. The first is honesty: the same `fieldError` runs whether the
 * visitor types into the box or `npm run smoke` calls it directly, so the validation cannot
 * be decorative on one side of that line. The second is that the deliverable is the composed
 * brief — posted to an endpoint when one is wired, handed to a mail client when it is not — and
 * this is the only place it is written.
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
 * The service as an inbox should read it. A real discipline prints its label. `Something else` prints
 * the words typed into that same box — the box is the answer now, not a label pointing at a note — and
 * falls back to the option's own words when nothing was typed.
 */
function serviceAnswer(values) {
  const chosen = clean(values.service);
  const label = serviceLabels.get(chosen);
  if (!label) return null;
  return chosen === otherServiceValue ? clean(values.serviceNote) || label : label;
}

/**
 * The email itself: the description leads because that is what gets read, and the four
 * short answers follow as a signature block so nothing has to be parsed out of a paragraph.
 * `—` stands for a value the visitor never gave, which is only reachable through the
 * fallback path — validation refuses to compose an incomplete brief.
 *
 * The `Something else` answer carries the words typed under it (`Service required: a launch campaign`),
 * because a hatch with no description behind it tells me nothing. Those words belong to the hatch
 * alone: choose a real discipline afterwards and they are dropped rather than sent as a contradiction.
 */
export function draftFor(values = {}) {
  const name = clean(values.name);
  const replyTo = clean(values.email);
  const company = clean(values.company);
  const chosen = clean(values.service);
  const answer = serviceAnswer(values);
  const isOther = chosen === otherServiceValue;
  const brief = clean(values.message);

  /* The subject names what they asked for. Under the hatch that is the typed phrase, and only when
     the box was left empty does it fall back to the general enquiry. */
  const named = isOther ? clean(values.serviceNote) : answer;

  const subject = [
    named || 'Project enquiry',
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

/**
 * What leaves the page when an endpoint is wired.
 *
 * Underscore fields belong to Formspree, the rest are the five answers. `_subject` is the same line
 * the mailto draft builds, so a brief reads alike whichever way it arrives. A field named `email`
 * becomes the reply-to address, which is what makes one click in the inbox answer the visitor
 * rather than the owner. `service` travels as its label, never as the option id — an inbox is read
 * by a person. `_gotcha` is the honeypot: no human can see it, so anything in it is a bot.
 *
 * The words typed under the hatch ride in `service`, exactly as they ride in the draft, and a phrase
 * left there under a real discipline is dropped here too.
 */
export function payloadFor(values = {}) {
  const { subject } = draftFor(values);
  const answer = serviceAnswer(values);

  return {
    _subject: subject,
    name: clean(values.name),
    email: clean(values.email),
    company: clean(values.company),
    service: answer || '—',
    message: clean(values.message),
    _gotcha: '',
  };
}

/**
 * Posts the brief to one endpoint. The transport is a parameter so the suite can watch a send
 * happen without sending one — a form service counts every submission against the owner's monthly
 * allowance, and a test that posted for real would spend it on every run.
 *
 * Resolves `{ ok, message }` and never throws: the caller's only other job is to fall back to the
 * mail draft, and a rejected promise on a flaky network would leave the form stranded mid-send with
 * nothing to show.
 *
 * The body goes as `FormData` rather than JSON. Same fields either way, but a multipart POST is a
 * CORS-simple request, so the browser sends it without a preflight the endpoint would have to
 * answer — one fewer thing that can fail on a visitor's network.
 */
export async function postBrief(href, values, request = globalThis.fetch) {
  const body = new FormData();
  Object.entries(payloadFor(values)).forEach(([key, value]) => body.append(key, String(value)));

  try {
    const response = await request(href, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
    });
    const data = await response.json().catch(() => null);

    /* A 200 whose body says no is a refusal. Formspree answers 200 on some rejected posts, and
       trusting the status line alone would report a send that never happened. */
    if (response.ok && data?.ok !== false) return { ok: true };
    return { ok: false, message: data?.message ?? `The form service answered ${response.status}.` };
  } catch (error) {
    return { ok: false, message: error?.message ?? 'The browser refused the request.' };
  }
}

/**
 * The form's own entry point: post if an endpoint is wired, decline if it is not. Declining is what
 * keeps the two transports in one place — the component asks this and falls back to the mail draft
 * on any `ok: false`.
 */
export async function sendBrief(values) {
  if (!formEndpointId) return { ok: false, message: 'No endpoint is wired yet.' };
  return postBrief(formEndpointHref, values);
}
