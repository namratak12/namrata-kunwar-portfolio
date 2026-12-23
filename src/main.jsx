// Starting point: loads the fonts and styles, then puts <App /> on the page. You rarely need to touch this.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Self-hosted fonts (no external requests)
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
