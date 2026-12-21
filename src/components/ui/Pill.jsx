/** Skill pill from the About section. */
export function Pill({ children }) {
  return (
    <span className="rounded-full border border-line bg-surface px-4 py-1.5 text-[0.86rem] font-semibold tracking-[0.04em] text-ink break-words max-w-full max-[767px]:text-center">
      {children}
    </span>
  );
}

export default Pill;
