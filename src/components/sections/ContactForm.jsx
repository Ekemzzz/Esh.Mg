import { useId, useRef, useState } from 'react';
import { AlertCircle, Check, ChevronDown, Copy, Send } from 'lucide-react';
import { contactSection, formFields, initialValues, otherServiceValue, serviceOptions } from '../../data/contact';
import { email } from '../../data/links';
import { draftFor, failedSummary, mailtoFor, validateAll } from '../../utils/contact';

const { form: copy } = contactSection;

const LABEL = 'label-caps mb-[0.45rem] block text-muted';
/* `field` is the system's form primitive; `field-invalid` is declared after it in
   utilities.css, which is what makes the accent rule win over the hairline one. */
const FIELD = 'field';
const INVALID = 'field-invalid';

const labelOf = (name) => formFields.find((field) => field.name === name)?.label ?? name;

/**
 * One labelled control plus whatever the form has to say about it.
 *
 * The describedby ids are built from the nodes that actually render: a help line that is
 * not there is never referenced, and an error line only enters the DOM with its id in the
 * same render. `aria-invalid` follows the same rule, so it is only ever `true`.
 */
function Field({ field, controlId, describedBy, value, invalid, onChange, onBlur, inputRef }) {
  const shared = {
    id: controlId,
    name: field.name,
    value,
    onChange,
    onBlur,
    placeholder: field.placeholder,
    ref: inputRef,
    className: [FIELD, invalid && INVALID, field.type === 'textarea' && 'resize-y']
      .filter(Boolean)
      .join(' '),
    ...(field.required ? { required: true } : {}),
    ...(invalid ? { 'aria-invalid': 'true' } : {}),
    ...(describedBy ? { 'aria-describedby': describedBy } : {}),
  };

  if (field.type === 'textarea') {
    return <textarea rows={field.rows} maxLength={field.max} {...shared} />;
  }

  if (field.type === 'select') {
    return (
      <div className="relative min-w-0">
        <select {...shared} className={`${shared.className} appearance-none pr-[2.6rem]`}>
          <option value="">{field.placeholder}</option>
          {serviceOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className="pointer-events-none absolute right-[0.95rem] top-1/2 -translate-y-1/2 text-muted"
        />
      </div>
    );
  }

  return (
    <input
      type={field.type}
      autoComplete={field.autoComplete}
      {...(field.inputMode ? { inputMode: field.inputMode } : {})}
      {...shared}
    />
  );
}

/**
 * The box the escape hatch opens.
 *
 * `Something else` used to be a dead end — the list carries no row for a job this page does not
 * advertise, and the only place left to say what was needed was the description two fields down.
 * This asks for it in one line, in the visitor's own words. It is deliberately not one of the five:
 * never validated, never counted among the failures, and `draftFor` carries it only while the hatch
 * is the answer.
 *
 * Exported so the suite can render it with something already typed. The form renders this same
 * component, so the assertion is about the control rather than a copy of it.
 */
export function ServiceNote({ controlId, value, onChange }) {
  return (
    <div className="mt-[0.7rem]">
      <label className={LABEL} htmlFor={controlId}>
        {copy.otherNote.label}
      </label>
      <input
        id={controlId}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={copy.otherNote.placeholder}
        autoComplete="off"
        className={FIELD}
      />
    </div>
  );
}

/**
 * The brief, collected and composed into an email.
 *
 * There is no server here, and pretending otherwise would mean a success message that
 * lies. So the form does two things instead: it validates every field against
 * `utils/contact.js` and refuses to compose an incomplete brief, and when it is satisfied
 * it writes the email, hands it to the visitor's mail client, and *shows what it wrote* —
 * with a copy button, because a machine with no default mail app is a normal thing to meet.
 *
 * The controls do not animate. A field that fades in while someone is reaching for it is a
 * worse field, and nothing else in this panel needs to move.
 */
export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  /** null while editing · 'invalid' after a rejected send · 'drafted' after a accepted one. */
  const [outcome, setOutcome] = useState(null);
  const [drafted, setDrafted] = useState(null);
  const [clipboard, setClipboard] = useState(null);
  const refs = useRef({});

  const { errors, failed, count, first } = validateAll(values);

  const showFor = (name) => Boolean((touched[name] || outcome === 'invalid') && errors[name]);

  const change = (name) => (event) => {
    setValues((prev) => ({ ...prev, [name]: event.target.value }));
    setClipboard(null);
  };

  const blur = (name) => () => setTouched((prev) => (prev[name] ? prev : { ...prev, [name]: true }));

  const focusField = (name) => refs.current[name]?.focus();

  const onSubmit = (event) => {
    event.preventDefault();
    const result = validateAll(values);
    if (!result.ok) {
      setOutcome('invalid');
      setTouched(Object.fromEntries(formFields.map((field) => [field.name, true])));
      focusField(result.first);
      return;
    }
    const draft = draftFor(values);
    const href = mailtoFor(values);
    setDrafted({ ...draft, href });
    setOutcome('drafted');
    window.location.href = href;
  };

  const reset = () => {
    setValues(initialValues);
    setTouched({});
    setOutcome(null);
    setDrafted(null);
    setClipboard(null);
    focusField(formFields[0].name);
  };

  const copyDraft = () => {
    const text = drafted?.body ?? '';
    navigator.clipboard
      ?.writeText(text)
      .then(() => setClipboard(true))
      .catch(() => setClipboard('failed'));
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={`${uid}-heading`}
      className="min-w-0 border border-line bg-paper p-[clamp(1.4rem,3vw,2.2rem)]"
    >
      <h3 id={`${uid}-heading`} className="display break-words text-display-5 text-ink">
        {copy.heading}
      </h3>
      {/* The sentence that used to stand under this heading is gone by instruction; the grid keeps
          its own top margin, so the panel opens on the fields. */}

      {outcome === 'drafted' && drafted ? (
        /* ── The draft, shown rather than asserted ─────────────────────────── */
        <div className="mt-[1.3rem]">
          <p className="label-caps flex items-start gap-[0.5rem] text-accent">
            <Check size={15} aria-hidden="true" className="mt-[0.15rem] shrink-0" />
            {copy.success.title}
          </p>
          <p className="mt-[0.6rem] max-w-[52ch] text-body-sm leading-[1.7] text-muted">
            {copy.success.body}
          </p>

          <dl className="mt-[1.2rem] border-t border-line">
            {[
              [copy.success.toLabel, drafted.to],
              [copy.success.subjectLabel, drafted.subject],
            ].map(([key, val]) => (
              <div
                key={key}
                className="flex flex-wrap items-baseline justify-between gap-x-[1rem] gap-y-[0.15rem] border-b border-line py-[0.5rem]"
              >
                <dt className="label-caps shrink-0 text-muted">{key}</dt>
                <dd className="min-w-0 break-words text-small text-ink">{val}</dd>
              </div>
            ))}
          </dl>

          <p className="label-caps mt-[1.1rem] text-muted">{copy.success.previewLabel}</p>
          <div className="mt-[0.5rem] max-h-[15rem] overflow-auto whitespace-pre-wrap break-words border border-line bg-page p-[0.95rem] text-small leading-[1.65] text-muted">
            {drafted.body}
          </div>

          {clipboard ? (
            <p role="status" className="mt-[0.7rem] text-small leading-[1.6] text-accent">
              {clipboard === true ? copy.success.copied : copy.success.copyFailed}
            </p>
          ) : null}

          <p className="mt-[1rem] max-w-[58ch] text-small leading-[1.6] text-muted">
            {copy.noClient}
          </p>

          <div className="mt-[1.3rem] flex flex-wrap gap-[0.6rem]">
            <button type="button" className="chip" onClick={copyDraft}>
              <Copy size={13} aria-hidden="true" />
              {copy.success.copy}
            </button>
            <a href={drafted.href} className="chip">
              <Send size={13} aria-hidden="true" />
              {copy.success.openMail}
            </a>
            <button type="button" className="chip" onClick={reset}>
              {copy.success.reset}
            </button>
          </div>
        </div>
      ) : (
        /* ── The brief, collected ─────────────────────────────────────────── */
        <>
          <div className="mt-[1.4rem] grid gap-x-[1.1rem] gap-y-[1.25rem] min-[560px]:grid-cols-[repeat(2,minmax(0,1fr))]">
            {formFields.map((field) => {
              const controlId = `${uid}-${field.name}`;
              const errorId = `${controlId}-error`;
              const helpId = `${controlId}-help`;
              const invalid = showFor(field.name);
              const describedBy = [invalid ? errorId : null, field.help ? helpId : null]
                .filter(Boolean)
                .join(' ');

              return (
                <div
                  key={field.name}
                  className={`min-w-0 ${field.span === 'full' ? 'min-[560px]:col-span-2' : ''}`.trim()}
                >
                  <div className="flex items-baseline justify-between gap-[0.8rem]">
                    <label className={LABEL} htmlFor={controlId}>
                      {field.label}
                    </label>
                    {field.max ? (
                      <span className="shrink-0 text-small tabular-nums text-muted">
                        {values[field.name].length}/{field.max}
                      </span>
                    ) : null}
                  </div>

                  <Field
                    field={field}
                    controlId={controlId}
                    describedBy={describedBy || undefined}
                    value={values[field.name]}
                    invalid={invalid}
                    onChange={change(field.name)}
                    onBlur={blur(field.name)}
                    inputRef={(node) => {
                      refs.current[field.name] = node;
                    }}
                  />

                  {invalid ? (
                    <p
                      id={errorId}
                      className="mt-[0.4rem] flex items-start gap-[0.4rem] text-small leading-[1.55] text-accent"
                    >
                      <AlertCircle size={13} aria-hidden="true" className="mt-[0.2rem] shrink-0" />
                      {errors[field.name]}
                    </p>
                  ) : null}

                  {field.help ? (
                    <p id={helpId} className="mt-[0.4rem] max-w-[52ch] text-small leading-[1.55] text-muted">
                      {field.help}
                    </p>
                  ) : null}

                  {/* The hatch, opened. Gated on the value alone, so no other option in the list can
                      summon a box the visitor did not ask for. It sits after the select's own guidance
                      so that line still reads as belonging to the list rather than to this box. */}
                  {field.type === 'select' && values.service === otherServiceValue ? (
                    <ServiceNote
                      controlId={`${controlId}-note`}
                      value={values.serviceNote}
                      onChange={change('serviceNote')}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* The line that used to say all five were needed is gone; every control still carries
              its own `required`, and the failure summary names whatever is missing. */}
          {outcome === 'invalid' && count > 0 ? (
            <div role="alert" className="mt-[1.1rem] border border-line bg-page p-[1rem]">
              <p className="label-caps flex items-start gap-[0.5rem] text-accent">
                <AlertCircle size={14} aria-hidden="true" className="mt-[0.2rem] shrink-0" />
                {failedSummary(count, copy.failed)}
              </p>
              <p className="mt-[0.45rem] text-small leading-[1.6] text-muted">{copy.failed.body}</p>
              <ul className="mt-[0.7rem] grid gap-y-[0.35rem]">
                {failed.map((name) => (
                  <li key={name}>
                    <button
                      type="button"
                      onClick={() => focusField(name)}
                      className="flex text-left items-start gap-[0.45rem] text-small leading-[1.55] text-accent underline-offset-[3px] hover:underline"
                    >
                      <span className="label-caps shrink-0">{copy.failed.jump}</span>
                      {labelOf(name)} — {errors[name]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <button type="submit" className="btn-base btn-solid mt-[1.5rem] w-fit self-start max-[480px]:w-full max-[480px]:justify-center">
            <Send size={16} aria-hidden="true" />
            {copy.submit}
          </button>

          {/* Without script the form cannot compose anything, so it says so and points at
              the channel that still works. */}
          <noscript>
            <p className="mt-[0.9rem] text-small leading-[1.6] text-muted">
              This form needs JavaScript to write the email. Email{' '}
              <a href={`mailto:${email}`} className="text-accent underline">
                {email}
              </a>{' '}
              instead.
            </p>
          </noscript>
        </>
      )}
    </form>
  );
}

export default ContactForm;
