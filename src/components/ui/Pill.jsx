/**
 * Skill / platform tag. Editorial: barely a corner, a hairline rather than a
 * fill, and the same uppercase label voice as the navigation.
 */
export function Pill({ children }) {
  return (
    <span className="rounded-field border border-line bg-paper px-[0.95rem] py-[0.4rem] text-label-xs uppercase text-muted break-words max-w-full max-[767px]:text-center">
      {children}
    </span>
  );
}

export default Pill;
