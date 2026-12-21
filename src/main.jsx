import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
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
