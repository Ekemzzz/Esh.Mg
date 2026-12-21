/**
 * Matte film grain over the whole page. Was `body::before` in the legacy
 * stylesheet; moved to its own layer so it sits above the background and below
 * the content without fighting z-index on the body.
 */
export function FilmGrain() {
  return <div className="film-grain" aria-hidden="true" />;
}

export default FilmGrain;
