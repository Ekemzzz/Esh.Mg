import { useId, useState } from 'react';
import { Send } from 'lucide-react';
import { contactSection } from '../../data/site';
import { email } from '../../data/links';

const { form } = contactSection;

// No `focus:outline-none` here: the global `:focus-visible` ring in tailwind.css is
// the only keyboard focus indicator these fields get.
const FIELD =
  'w-full min-w-0 rounded-[10px] border border-line bg-bg3 px-4 py-[0.75rem] text-[0.92rem] text-ink placeholder:text-muted transition-colors focus:border-accent';
const LABEL = 'mb-[0.4rem] block text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-muted';

/**
 * The legacy site had no form at all — just six channel links. This adds one
 * without inventing infrastructure: submitting composes a `mailto:` and hands it
 * to the visitor's mail client, so nothing is stored, sent or third-party hosted.
 */
export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const set = (key) => (event) => {
    setValues((prev) => ({ ...prev, [key]: event.target.value }));
    if (status) setStatus('');
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const body = [values.message, '', `— ${values.name}`, values.email].join('\n');
    const query = new URLSearchParams({ subject: values.subject || 'Community management enquiry', body });
    setStatus('Your mail app should now be open with the message ready to send.');
    window.location.href = `mailto:${email}?${query.toString()}`;
  };

  return (
    <form
      onSubmit={onSubmit}
      aria-labelledby={`${uid}-heading`}
      className="flex min-w-0 flex-col rounded-2xl border border-line bg-surface p-[clamp(1.35rem,2.4vw,1.8rem)]"
    >
      <h3 id={`${uid}-heading`} className="text-card-title mb-[1.2rem] font-bold">
        {form.heading}
      </h3>

      <div className="mb-[1rem] grid gap-[1rem] min-[520px]:grid-cols-2">
        <div>
          <label className={LABEL} htmlFor={`${uid}-name`}>
            {form.name}
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            className={FIELD}
            value={values.name}
            onChange={set('name')}
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${uid}-email`}>
            {form.email}
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            className={FIELD}
            value={values.email}
            onChange={set('email')}
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="mb-[1rem]">
        <label className={LABEL} htmlFor={`${uid}-subject`}>
          {form.subject}
        </label>
        <input
          id={`${uid}-subject`}
          name="subject"
          className={FIELD}
          value={values.subject}
          onChange={set('subject')}
        />
      </div>

      <div className="mb-[1.2rem]">
        <label className={LABEL} htmlFor={`${uid}-message`}>
          {form.message}
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          className={`${FIELD} resize-y`}
          value={values.message}
          onChange={set('message')}
          required
        />
      </div>

      <button type="submit" className="btn-base w-fit self-start bg-accent text-white hover:opacity-85 max-[480px]:w-full">
        <Send size={16} aria-hidden="true" />
        {form.submit}
      </button>

      <p className="text-muted mt-[0.9rem] text-[0.76rem] leading-[1.6]" aria-live="polite">
        {status || form.note}
      </p>
    </form>
  );
}

export default ContactForm;
