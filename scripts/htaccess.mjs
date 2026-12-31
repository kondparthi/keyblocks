// Redirects from old addresses to the new ones (301, so Google carries the ranking over)
const DESIGN_FILES = {
  Keystone: 'home', Main: 'home', About: 'about', Services: 'services', Strategy: 'strategy', Branding: 'branding',
  Technology: 'technology', RoutePush: 'routePush', Work: 'work', Careers: 'careers', Audit: 'audit', Ideas: 'blog',
  ArticleMarketing: 'articleMarketing', ArticleStartups: 'articleStartups', ArticleTata: 'articleTata',
  Privacy: 'privacy', Terms: 'terms', Copyright: 'copyright',
};

// Pages of the current live PHP website that have a clear match in the new one.
// No match yet: schedule, pricing, webinars, webinars-appointment, media, it-staffing-consulting.
const OLD_PHP = {
  index: 'home', 'about-keyblocks': 'about', services: 'services', 'strategy-consulting': 'strategy',
  success: 'work', casestudies: 'work', portfolio: 'work', careers: 'careers', blog: 'blog',
  contact: 'audit', 'free-assesment': 'audit', 'privacy-policy': 'privacy', 'terms-conditions': 'terms',
  'business-strategy-consulting-hyderabad': 'articleMarketing', icarusmyth: 'articleStartups',
  anhonourtoratantatasleadership: 'articleTata',
};

export function htaccess(PAGES, base, preview) {
  const to = (key) => base + PAGES[key].path.slice(1);
  const rules = Object.entries(DESIGN_FILES).map(
    ([file, key]) => `RewriteRule ^${preview ? '' : '(?:newweb/)?'}${file}(?:Phone[23]?)?\\.dc\\.html$ ${to(key)} [R=301,L]`,
  );
  if (!preview) rules.push('', ...Object.entries(OLD_PHP).map(([file, key]) => `RewriteRule ^${file}\\.php$ ${to(key)} [R=301,L]`));
  return `DirectoryIndex index.html index.php
Options -Indexes
ErrorDocument 404 ${base}404.html

<IfModule mod_rewrite.c>
RewriteEngine On
RewriteRule (^|/)\\.git - [F,L]
${rules.join('\n')}
</IfModule>

<IfModule mod_headers.c>
<FilesMatch "\\.(js|css|jpg|png|webp|mp4)$">
Header set Cache-Control "public, max-age=2592000"
</FilesMatch>
<FilesMatch "\\.html$">
Header set Cache-Control "no-cache"
</FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript text/javascript application/xml
</IfModule>
`;
}
