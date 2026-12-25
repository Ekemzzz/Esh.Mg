import Enter from '../ui/Enter';

/** Two-digit numerals, so 01–05 align and the index reads as a sequence. */
const pad = (n) => String(n).padStart(2, '0');

/** The quiet label in front of the project list. */
const EXAMPLES_LABEL = 'Done for';

/**
 * One discipline of the Services index: a numbered rail down the left — numeral,
 * title, one-line position, type only — and the roles down the right.
 *
 * Each role is a row, not a card. Inside the row the name and summary hold a
 * narrow left measure and the services they cover sit opposite, which is how a
 * prospectus sets out the same information. Rules come from the section itself:
 * a strong hairline above each group, a light one between roles.
 *
 * The rail carries no plate. The numeral and the title are set on the display ramp
 * instead, so the group opens on type rather than a thumbnail of the work, which the
 * Content section two screens later already shows at full size. `statement` is optional
 * and no discipline currently ships one, so a rail is numeral and title alone.
 *
 * The `id` is the target the footer's Services column deep-links into, so a discipline can be
 * pointed at without sending the reader to the top of the index.
 */
export function ServiceGroup({ id, index, title, statement, roles }) {
  return (
    <div
      id={id ? `service-${id}` : undefined}
      className="service-group grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.75rem,3.5vw,3.5rem)] gap-y-[1.6rem] border-t border-line-strong pt-[clamp(1.9rem,3.5vw,3rem)] pb-[clamp(1.6rem,3.2vw,2.7rem)] min-[900px]:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] min-[1180px]:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] min-[1180px]:gap-x-[4.5rem]"
    >
      {/* ── The rail: type only ──────────────────────────────────────────── */}
      <div className="min-w-0">
        <Enter as="p" className="index-numeral text-[clamp(3rem,5.5vw,4.25rem)]">
          {pad(index)}
        </Enter>
        <Enter as="h3" delay={0.06} className="text-display-4 mt-[0.9rem] text-ink">
          {title}
        </Enter>
        {statement ? (
          <Enter as="p" delay={0.12} className="mt-[0.7rem] max-w-[38ch] text-body text-muted">
            {statement}
          </Enter>
        ) : null}
      </div>

      {/* ── The roles ────────────────────────────────────────────────────── */}
      <div className="grid min-w-0">
        {roles.map((role, roleIndex) => (
          <Enter
            key={role.name}
            amount={0.3}
            delay={roleIndex * 0.05}
            className="service-role grid min-w-0 grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-[1.1rem] border-t border-line py-[clamp(1.4rem,2.6vw,1.9rem)] first:border-t-0 first:pt-0 min-[700px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.55fr)]"
          >
            <div className="min-w-0">
              <h4 className="text-title text-ink">{role.name}</h4>
              <p className="mt-[0.55rem] max-w-[42ch] text-body-sm text-muted">{role.summary}</p>
            </div>

            <div className="min-w-0">
              <ul className="grid gap-y-[0.5rem]">
                {role.services.map((service) => (
                  <li key={service} className="tick-item max-w-[54ch] text-small text-muted">
                    {service}
                  </li>
                ))}
              </ul>

              {role.examples?.length ? (
                <p className="mt-[1.2rem] flex flex-wrap items-baseline gap-x-[0.6rem] gap-y-[0.3rem]">
                  <span className="label-caps text-muted">{EXAMPLES_LABEL}</span>
                  <span className="label-caps text-accent">{role.examples.join(' · ')}</span>
                </p>
              ) : null}
            </div>
          </Enter>
        ))}
      </div>
    </div>
  );
}

export default ServiceGroup;
