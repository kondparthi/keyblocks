// npm run build           -> dist/         for keyblocksstrategy.com
// npm run build:newweb    -> dist-newweb/  for keyblocksstrategy.com/newweb/ (hidden from Google)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { htaccess } from './htaccess.mjs';

const folder = process.argv[2]; // e.g. "newweb"
const base = folder ? `/${folder}/` : '/';
const out = folder ? `dist-${folder}` : 'dist';
const ssr = 'node_modules/.ssr';
process.env.BASE = base;

await build({ base, build: { outDir: out, emptyOutDir: true } });
await build({ base, logLevel: 'warn', build: { ssr: 'src/entry-server.jsx', outDir: ssr, emptyOutDir: true, manifest: false, copyPublicDir: false } });

const { PAGES, SITE_URL, GOOGLE_TAG, LAST_UPDATED, NOT_FOUND, canonical, shareImage, structuredData, render } = await import(
  pathToFileURL(path.resolve(ssr, 'entry-server.js')).href
);
const template = fs.readFileSync(`${out}/index.html`, 'utf8');
const manifest = JSON.parse(fs.readFileSync(`${out}/.vite/manifest.json`, 'utf8'));
fs.rmSync(`${out}/.vite`, { recursive: true });

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function head(page, component) {
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
  ];
  if (page.noindex || folder) tags.push('<meta name="robots" content="noindex" />');
  if (!page.noindex) {
    tags.push(
      `<link rel="canonical" href="${canonical(page)}" />`,
      `<meta property="og:type" content="${page.type === 'article' ? 'article' : 'website'}" />`,
      '<meta property="og:site_name" content="Keyblocks Strategy Consulting" />',
      `<meta property="og:title" content="${esc(page.title)}" />`,
      `<meta property="og:description" content="${esc(page.description)}" />`,
      `<meta property="og:url" content="${canonical(page)}" />`,
      `<meta property="og:image" content="${shareImage(page)}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      `<script type="application/ld+json" id="structured-data">${JSON.stringify(structuredData(page)).replace(/</g, '\\u003c')}</script>`,
    );
  }
  // Live site only: the preview build must not add visits to Google Analytics
  if (!folder)
    tags.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG}"></script>`,
      `<script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GOOGLE_TAG}');</script>`,
    );
  const chunk = manifest[`src/pages/${component}.jsx`];
  for (const file of [chunk.file, ...(chunk.imports || []).map((i) => manifest[i].file)])
    tags.push(`<link rel="modulepreload" crossorigin href="${base}${file}" />`);
  return tags.join('\n    ');
}

function write(file, page, component, url) {
  const html = template
    .replace('<!--head-->', () => head(page, component))
    .replace('<!--app-->', () => render(component, url));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

for (const page of Object.values(PAGES)) write(`${out}${page.path}index.html`, page, page.component, page.path);
write(`${out}/404.html`, NOT_FOUND, 'NotFound', '/404/');

if (folder) {
  fs.writeFileSync(`${out}/.htaccess`, htaccess(PAGES, base, true));
} else {
  const priority = (p) => (p === PAGES.home ? '1.0' : p.type === 'article' ? '0.6' : '0.8');
  const urls = Object.values(PAGES).map(
    (p) => `  <url>\n    <loc>${canonical(p)}</loc>\n    <lastmod>${LAST_UPDATED}</lastmod>\n    <priority>${priority(p)}</priority>\n  </url>`,
  );
  fs.writeFileSync(
    `${out}/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  );
  fs.writeFileSync(`${out}/robots.txt`, `User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  fs.writeFileSync(`${out}/.htaccess`, htaccess(PAGES, base, false));
}
console.log(`\n${Object.keys(PAGES).length} pages written to ${out}/`);
