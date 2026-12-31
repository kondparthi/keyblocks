import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';

export { GOOGLE_TAG, LAST_UPDATED, PAGES, SITE_URL } from './routes.js';
export { NOT_FOUND, canonical, shareImage, structuredData } from './lib/seo.js';

const files = import.meta.glob('./pages/*.jsx', { eager: true });

export function render(name, path) {
  const Page = files[`./pages/${name}.jsx`].default;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return renderToString(
    <StaticRouter basename={base || '/'} location={base + path}>
      <Page />
    </StaticRouter>,
  );
}
