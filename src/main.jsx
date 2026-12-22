import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
/* Self-hosted, variable, subset by unicode-range: the display serif carries the
   design, so it ships with the site rather than with a third-party request. */
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import './styles/tailwind.css';
import { App } from './App';
import { site } from './data/site';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

/**
 * The legacy script rewrote `document.title` every 350ms, which fought the static
 * `<title>` and made the tab unreadable. The marquee is gone; the "come back" nudge
 * for visitors who switch away is kept.
 */
const BASE_TITLE = document.title;
window.addEventListener('blur', () => {
  document.title = site.blurTitle;
});
window.addEventListener('focus', () => {
  document.title = BASE_TITLE;
});
