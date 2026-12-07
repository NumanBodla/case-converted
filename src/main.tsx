import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './styles/tokens.css';
import './styles/global.css';

const rootEl = document.getElementById('root');
if (rootEl) {
  const currentPath = window.location.pathname || '/';
  if (rootEl.hasChildNodes() && !rootEl.innerHTML.includes('<!--ssr-outlet-->')) {
    hydrateRoot(
      rootEl,
      <React.StrictMode>
        <App routePath={currentPath} />
      </React.StrictMode>
    );
  } else {
    createRoot(rootEl).render(
      <React.StrictMode>
        <App routePath={currentPath} />
      </React.StrictMode>
    );
  }
}
