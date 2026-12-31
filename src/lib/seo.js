import { PAGES, SITE_URL } from '../routes.js';

export const NOT_FOUND = { title: 'Page not found | Keyblocks', description: 'This page does not exist.', noindex: true };

const trim = (path) => path.replace(/\/+$/, '') || '/';
export const findPage = (pathname) => Object.values(PAGES).find((page) => trim(page.path) === trim(pathname));
export const canonical = (page) => SITE_URL + page.path;
export const shareImage = (page) => `${SITE_URL}/images/${page.image}`;

const ORG = {
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: 'Keyblocks Strategy Consulting',
  legalName: 'Keyblocks Strategy Consulting Private Limited',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/keyblocks-strategy-consulting.png`,
  image: shareImage(PAGES.home),
  email: 'info@keyblocksstrategy.com',
  telephone: '+919154160948',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Ushasri Square, Road Number 1, Janardana Hills, P Janardhan Reddy Nagar, Gachibowli',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500032',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.facebook.com/keyblocksstrategy/',
    'https://www.instagram.com/keyblocksstrategy/',
    'https://in.linkedin.com/company/kbscpl',
    'https://www.youtube.com/@keyblockstrategy',
  ],
};

// Structured data for Google: company, breadcrumbs, services and articles
export function structuredData(page) {
  const graph = [ORG];
  if (page !== PAGES.home) {
    const trail = [PAGES.home, page.parent && PAGES[page.parent], page].filter(Boolean);
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.label, item: canonical(p) })),
    });
  }
  const base = { name: page.label, description: page.description, url: canonical(page) };
  if (page.type === 'service') graph.push({ '@type': 'Service', ...base, provider: { '@id': ORG['@id'] } });
  if (page.type === 'article')
    graph.push({
      '@type': 'BlogPosting',
      headline: page.label,
      description: page.description,
      image: shareImage(page),
      mainEntityOfPage: canonical(page),
      author: { '@id': ORG['@id'] },
      publisher: { '@id': ORG['@id'] },
    });
  return { '@context': 'https://schema.org', '@graph': graph };
}
