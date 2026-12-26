import { about } from './site.js';
import { serviceGroups } from './services.js';

/**
 * The Hire Me section: the headline the brief gave, the four direct channels, and the
 * contact form — its fields, its answer options and every string it can say back.
 *
 * Two things are deliberately *derived* rather than retyped here:
 *
 *   · `serviceOptions` reads the four disciplines out of `services.js`, so the form can
 *     never ask for a service the page does not advertise, and a renamed discipline
 *     changes both places at once.
 *   · `hireFacts` reads Availability and Timezone out of `about.facts`, which is where
 *     those two claims already live.
 *
 * There are two transports and `formEndpointId` decides which one runs. With an id set, the brief is
 * POSTed to Formspree and arrives in the inbox unaided. With the id left empty there is no server
 * behind this form and no third-party endpoint: the transport is the `mailto:` composition the
 * pre-migration page already used, and every string in `formCopy` describes what actually happens —
 * the draft is handed to the visitor's mail client, and nothing is stored or sent by this page.
 */

/** The escape hatch: the one answer with no row in the Services index. */
export const otherServiceValue = 'other';

/** The four disciplines, plus the escape hatch the Services index promises. */
export const serviceOptions = [
  ...serviceGroups.map((group) => ({ value: group.id, label: group.title })),
  { value: otherServiceValue, label: 'Something else' },
];

export const serviceLabels = new Map(serviceOptions.map((option) => [option.value, option.label]));

const fact = (label) => about.facts.find((item) => item.label === label)?.value ?? '';

/**
 * What a client needs to know before writing. Availability and Timezone are read out of the About
 * facts so the two claims cannot drift apart. `Response` is written out here because this ledger is
 * now the only place the page promises the 24 hours: the numbered list that used to repeat it under
 * the channels is gone.
 */
export const hireFacts = [
  { label: 'Availability', value: fact('Availability') },
  { label: 'Response', value: 'Within 24 hours' },
  { label: 'Timezone', value: fact('Timezone') },
];

/**
 * The field order is the order a brief is read in: who, how to reply, who they are with,
 * what they need, then the detail. `min`/`max` are the validation rules and the counter
 * limit at the same time, so the hint under a field cannot disagree with its error.
 */
export const formFields = [
  {
    name: 'name',
    label: 'Name',
    type: 'text',
    span: 'half',
    required: true,
    autoComplete: 'name',
    placeholder: 'First and last name',
    errors: {
      required: 'Please add your name.',
      short: 'Two characters or more, please.',
    },
    min: 2,
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    span: 'half',
    required: true,
    autoComplete: 'email',
    placeholder: 'you@company.com',
    inputMode: 'email',
    errors: {
      required: 'Please enter your email.',
      format: 'That address is not complete yet. It should read name@example.com.',
    },
  },
  {
    name: 'company',
    label: 'Company or brand',
    type: 'text',
    span: 'half',
    required: true,
    autoComplete: 'organization',
    placeholder: 'Project, brand or team',
    errors: { required: 'Please name the company, brand or project.' },
  },
  {
    name: 'service',
    label: 'Service required',
    type: 'select',
    span: 'half',
    required: true,
    placeholder: 'Choose a discipline',
    /* No `help` line: the sentence that explained the list and pointed an unsure visitor at *Something
       else* is gone by instruction, key and all. The label, the four options and the hatch inside the
       box are the whole of it. */
    errors: {
      required: 'Please choose the closest discipline.',
      unknown: 'Choose one of the options in the list.',
    },
  },
  {
    name: 'message',
    label: 'Project description',
    type: 'textarea',
    span: 'full',
    required: true,
    rows: 5,
    max: 1200,
    placeholder:
      'What the project is, which channels it is on now, where you want it to get to, and when you would like to start.',
    /* No `min` and no `short` line, on instruction: however much a visitor writes is enough to
       send. Only `max` remains, and it is the counter's limit as well as the field's. */
    errors: {
      required: 'A few lines about the project, please.',
    },
  },
];

/**
 * The starting answers.
 *
 * `serviceNote` is not a sixth field: it is what the service box holds once `Something else` is
 * chosen, so it travels with the answers, is never validated and is never counted among the five.
 * See `otherServiceValue` and `form.otherNote`.
 */
export const initialValues = {
  ...Object.fromEntries(formFields.map((field) => [field.name, ''])),
  serviceNote: '',
};

/**
 * Where a finished brief actually goes.
 *
 * Formspree holds the endpoint. Create a form on formspree.io addressed to the inbox in
 * `links.js`, paste the id it prints (`https://formspree.io/f/`**`xnnnwqzz`**) here, and the submit
 * button starts posting real mail. The id is public on purpose — it is the only thing a visitor's
 * browser needs to know, and it authorises nothing but sending *into* the form — so it lives in the
 * data file rather than in a secret.
 *
 * While it is empty the transport stays what it has always been: the page writes the email, opens
 * the visitor's mail client and shows what it wrote. No copy may claim a send that has not been
 * wired, which is what the suite holds this file to.
 */
export const formEndpointId = 'xpprkkal';

/** Absolute, because it is posted to cross-origin. Empty until an id is set. */
export const formEndpointHref = formEndpointId ? `https://formspree.io/f/${formEndpointId}` : '';

export const contactSection = {
  /* The brief's headline, verbatim. SectionHeading sets `accent` in the display italic,
     which is where the sentence wants the emphasis. */
  titleLead: 'Have a Project in Mind? Let\'s',
  titleAccent: 'Make It Happen',
  titleTail: '.',
  sub: 'Whether you\'re looking for someone to manage your social media, create engaging content, build your community or develop a growth strategy, I\'d love to hear from you.',

  /* Three blocks were deleted from this section on instruction, and their keys went with them:
     `channelsLead` ("Four ways in"), the eyebrow that headed the channel column; `channelsNote`
     ("Email keeps the whole brief in one place. WhatsApp opens a chat…"), the line under those rows;
     and `whatTitle` with `whatNext`, the heading and three numbered steps that said what happens
     after the brief is sent. Nothing here is left unread — the rows print their own addresses, the
     form states its own transport, and the ledger below carries the reply time. */

  form: {
    heading: 'Start a brief',
    /* `intro` ("Five fields. It opens your mail app…") and `requiredLegend` ("All five are needed —
       the last one is the one I answer.") were deleted on instruction, keys and all. What the
       sentence still says lives on the button ("Write the brief"), in the draft the form shows
       after it, and in the `required` attribute on every control. */

    /* What the service box says once `Something else` turns it into a field to type in. No label of
       its own — the box keeps the label it already had. */
    otherNote: {
      placeholder: 'tell us what you want',
    },

    submit: 'Write the brief',
    sending: 'Sending your brief…',

    /**
     * Reachable only when `formEndpointId` is set and the POST came back accepted. `title` replaces the
     * panel's own heading rather than standing under it, so the sent state is one word and the way back:
     * no receipt, no reassurance line, no copy of a brief that has already gone. The reply time stays
     * where it was always stated — in the hiring ledger beside the form.
     */
    sent: {
      title: 'Sent',
      again: 'Write another',
    },

    /** Shown when a wired endpoint refuses the post: nothing was delivered, so the draft is. */
    sendFailed:
      'The send did not go through — no email left the page. The brief is written below: send it from your mail app, or copy it.',

    success: {
      title: 'The draft is ready to send',
      body: 'Your mail app should now be open with this message addressed, titled and written. Nothing leaves this page until you press send there.',
      previewLabel: 'What it says',
      toLabel: 'To',
      subjectLabel: 'Subject',
      copy: 'Copy the message instead',
      copied: 'Copied — paste it into any mail client.',
      copyFailed: 'This browser blocked the clipboard, but the text above can be selected and copied.',
      openMail: 'Open your mail app again',
      reset: 'Write another',
    },

    failed: {
      title: 'Not sent yet — the fields below need one more look',
      body: 'Nothing has left the page. Correct what is marked and the brief will write itself again.',
      jump: 'Go to',
      /** `%n` is replaced with the count, so the sentence cannot lie about it. */
      count: '%n field needs attention',
      countPlural: '%n fields need attention',
    },

    /** Shown when a mailto: has nothing to open. The channel above is the fallback. */
    noClient:
      'If nothing opened, this machine has no default mail app — send it from the Email link above, or copy the message here instead.',
  },
};
