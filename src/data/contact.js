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
 * There is no server behind this form and no third-party endpoint: the transport is the
 * `mailto:` composition the pre-migration page already used. Everything in `formCopy`
 * therefore describes what actually happens — the draft is handed to the visitor's mail
 * client, and nothing is stored or sent by this page.
 */

/** The four disciplines, plus the escape hatch the Services index promises. */
export const serviceOptions = [
  ...serviceGroups.map((group) => ({ value: group.id, label: group.title })),
  { value: 'other', label: 'Something else' },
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
      required: 'An email address is needed — it is the only way to reply.',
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
    help: 'If it is your own project and there is no company yet, write the project name.',
    errors: { required: 'Please name the company, brand or project.' },
  },
  {
    name: 'service',
    label: 'Service required',
    type: 'select',
    span: 'half',
    required: true,
    placeholder: 'Choose a discipline',
    help: 'The four disciplines this page is organised around. Not sure which? Choose Something else and describe it below.',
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
    min: 40,
    max: 1200,
    placeholder:
      'What the project is, which channels it is on now, where you want it to get to, and when you would like to start.',
    errors: {
      required: 'A few lines about the project, please.',
      short: 'A little more detail — 40 characters at least, so the first reply can be useful.',
    },
  },
];

export const initialValues = Object.fromEntries(formFields.map((field) => [field.name, '']));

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
    /** The promise the transport can actually keep. */
    intro: 'Five fields. It opens your mail app with the message already written.',
    requiredLegend: 'All five are needed — the last one is the one I answer.',
    submit: 'Write the brief',
    sending: 'Opening your mail app…',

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
