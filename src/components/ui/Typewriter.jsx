import { useTypewriter } from '../../hooks/useTypewriter';

/**
 * Hero headline. The typed characters are aria-hidden and the complete phrase
 * is offered to assistive tech up front — the legacy script overwrote
 * `textContent`, so a screen reader used to read a half-typed heading.
 */
export function Typewriter({ line1, line2, caretClass = 'type-line' }) {
  const { a, b, caret } = useTypewriter(line1, line2);

  return (
    <>
      <span className="sr-only">{`${line1} ${line2}`}</span>
      <span aria-hidden="true">
        <span
          className={`${caretClass} line1`}
          data-caret={caret === 1 ? 'true' : undefined}
        >
          {a}
        </span>
        <br />
        <span
          className={`${caretClass} line2 text-accent`}
          data-caret={caret === 2 ? 'true' : undefined}
        >
          {b}
        </span>
      </span>
    </>
  );
}

export default Typewriter;
