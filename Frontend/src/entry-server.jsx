import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import * as HelmetAsync from 'react-helmet-async';
import App from './App.jsx';

const HelmetProvider = HelmetAsync.HelmetProvider || HelmetAsync.default?.HelmetProvider;

export function render(url) {
  const helmetContext = {};
  const appHtml = renderToString(
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </React.StrictMode>
  );

  const { helmet } = helmetContext;
  const headTags = [
    helmet?.title?.toString() || '',
    helmet?.meta?.toString() || '',
    helmet?.link?.toString() || '',
    helmet?.script?.toString() || ''
  ]
    .filter(Boolean)
    .join('\n    ');

  return { appHtml, headTags };
}
