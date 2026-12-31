// Every URL, page title and Google description lives here.
// To change a URL, edit "path" below: menus, links, sitemap and canonical tags all follow it.
// If the site is already live, also add a redirect from the old path in scripts/htaccess.mjs.
export const SITE_URL = 'https://keyblocksstrategy.com';
export const GOOGLE_TAG = 'G-5YW034BYRD';
// Shown to search engines in sitemap.xml. Change it when page content changes.
export const LAST_UPDATED = '2026-12-31';

export const PAGES = {
  home: {
    "path": "/",
    "component": "Home",
    "label": "Home",
    "title": "Keyblocks | Strategy, marketing and technology firm in Hyderabad",
    "description": "Keyblocks finds the one block holding your business back, then builds your growth around it. Strategy, marketing and technology from one team in Hyderabad.",
    "image": "a-stone-arch-held-in-place-by-one-red-keystone.webp"
  },
  about: {
    "path": "/about-keyblocks/",
    "component": "About",
    "label": "About",
    "title": "About Keyblocks: our founders, team and culture",
    "description": "Meet founders Ravitheja Mungara and Mohan Babu Sompalle and the team of 100+ people behind Keyblocks, a strategy and technology firm in Hyderabad.",
    "image": "a-small-red-block-casting-the-shadow-of-a-tower.jpg"
  },
  services: {
    "path": "/business-consulting-digital-marketing-services/",
    "component": "Services",
    "label": "Services",
    "title": "Services: strategy, technology and marketing | Keyblocks",
    "description": "Business strategy, technology, and marketing and branding from one team. See how each one works and open the service your business needs.",
    "image": "a-stone-arch-held-in-place-by-one-red-keystone.webp"
  },
  strategy: {
    "path": "/business-strategy-consulting-hyderabad/",
    "component": "Strategy",
    "label": "Strategy",
    "title": "Business strategy consulting in Hyderabad | Keyblocks",
    "description": "Find the one reason growth has stalled and decide what to do about it. Brand strategy, market reach, sales strategy and business audits from Keyblocks.",
    "image": "a-stone-arch-held-in-place-by-one-red-keystone.webp",
    "parent": "services",
    "type": "service"
  },
  branding: {
    "path": "/branding-digital-marketing-agency-hyderabad/",
    "component": "Branding",
    "label": "Marketing and branding",
    "title": "Branding and digital marketing agency in Hyderabad | Keyblocks",
    "description": "Brand identity, packaging, social media, SEO and AI search, Google and Meta ads, PR and outdoor advertising from one full-time team in Hyderabad.",
    "image": "a-stone-arch-held-in-place-by-one-red-keystone.webp",
    "parent": "services",
    "type": "service"
  },
  technology: {
    "path": "/website-app-crm-development-hyderabad/",
    "component": "Technology",
    "label": "Technology",
    "title": "CRM, website and app development in Hyderabad | Keyblocks",
    "description": "Websites, online stores, web and mobile applications, custom CRM, integrations and AI automation, connected so that every enquiry gets an answer.",
    "image": "a-stone-arch-held-in-place-by-one-red-keystone.webp",
    "parent": "services",
    "type": "service"
  },
  routePush: {
    "path": "/ai-calling-agent-route-push/",
    "component": "RoutePush",
    "label": "Route Push",
    "title": "Route Push: AI calling agent for leads | Keyblocks",
    "description": "Route Push calls your leads while they are still warm, answers their questions, sends the details and books the visit. See every call on one screen.",
    "image": "a-stone-arch-held-in-place-by-one-red-keystone.webp",
    "parent": "services",
    "type": "service"
  },
  work: {
    "path": "/digital-marketing-case-studies/",
    "component": "Work",
    "label": "Work",
    "title": "Client results in education, healthcare and real estate | Keyblocks",
    "description": "What changed for Kairos, Omega Hospitals, Ridhira Zen, TruSpice and other Keyblocks clients, and the one block we moved first.",
    "image": "a-red-block-under-a-stone-beam-lifting-a-stack-of-stone-blocks.jpg"
  },
  careers: {
    "path": "/careers-hyderabad/",
    "component": "Careers",
    "label": "Careers",
    "title": "Careers in marketing, design and technology | Keyblocks Hyderabad",
    "description": "Join a flat team in Hyderabad where you learn, build, fail and build again. See open roles in marketing, creative and technology, and apply.",
    "image": "a-playful-tower-of-stone-blocks-with-a-red-block-on-top-and-a.jpg"
  },
  audit: {
    "path": "/free-website-social-media-audit/",
    "component": "FreeAudit",
    "label": "Free audit",
    "title": "Free website and social media audit | Keyblocks",
    "description": "Tell us your website and we will send a free audit of your website and social media, with the first things to fix. Or ask our team to call you.",
    "image": "a-stone-arch-held-in-place-by-one-red-keystone.webp"
  },
  blog: {
    "path": "/blog/",
    "component": "Blog",
    "label": "Ideas",
    "title": "Ideas for owners who are growing a business | Keyblocks",
    "description": "Short, useful articles from Keyblocks on marketing, growth and leadership for business owners.",
    "image": "a-shelf-of-stone-books-with-one-red-book-pulled-forward.jpg"
  },
  articleMarketing: {
    "path": "/blog/business-strategy-vs-marketing-hyderabad/",
    "component": "ArticleMarketing",
    "label": "Why Hyderabad businesses need more than marketing",
    "title": "Why Hyderabad businesses need more than marketing | Keyblocks",
    "description": "Marketing alone rarely fixes slow growth. What business strategy adds, and how to tell which one your company needs first.",
    "image": "a-stone-beam-held-up-at-one-end-by-a-single-red-block-its-other.jpg",
    "parent": "blog",
    "type": "article"
  },
  articleStartups: {
    "path": "/blog/why-fast-growing-startups-fail/",
    "component": "ArticleStartups",
    "label": "The Icarus problem: why fast-growing startups fall",
    "title": "The Icarus problem: why fast-growing startups fall | Keyblocks",
    "description": "Growth can hide the weakness that later brings a startup down. What the story of Icarus teaches founders about scaling.",
    "image": "a-stone-arch-held-in-place-by-one-red-keystone.webp",
    "parent": "blog",
    "type": "article"
  },
  articleTata: {
    "path": "/blog/ratan-tata-leadership-lessons/",
    "component": "ArticleTata",
    "label": "What Ratan Tata’s career teaches about the long view",
    "title": "What Ratan Tata’s career teaches about the long view | Keyblocks",
    "description": "Lessons for business owners from Ratan Tata’s career, and why the long view still wins.",
    "image": "stone-steps-rising-one-at-a-time-to-a-red-block-at-the-top.jpg",
    "parent": "blog",
    "type": "article"
  },
  privacy: {
    "path": "/privacy-policy/",
    "component": "Privacy",
    "label": "Privacy policy",
    "title": "Privacy policy | Keyblocks",
    "description": "What Keyblocks collects when you use this website, why we need it, and how to see it, correct it or have it deleted.",
    "image": "a-stone-arch-held-in-place-by-one-red-keystone.webp"
  },
  terms: {
    "path": "/terms-and-conditions/",
    "component": "Terms",
    "label": "Terms and conditions",
    "title": "Terms and conditions | Keyblocks",
    "description": "The rules for using the Keyblocks website, and what to expect when you send us an enquiry.",
    "image": "a-stone-arch-held-in-place-by-one-red-keystone.webp"
  },
  copyright: {
    "path": "/copyright-notice/",
    "component": "Copyright",
    "label": "Copyright notice",
    "title": "Copyright notice | Keyblocks",
    "description": "Who owns the words, pictures and designs on the Keyblocks website, and how to ask for permission to use them.",
    "image": "a-stone-arch-held-in-place-by-one-red-keystone.webp"
  }
};

export const PATHS = Object.fromEntries(Object.entries(PAGES).map(([key, page]) => [key, page.path]));
