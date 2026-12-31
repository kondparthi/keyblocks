import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { NOT_FOUND, canonical, findPage, shareImage, structuredData } from '../lib/seo.js';

// The first page's tags are already in its HTML file. This keeps them right as people move between pages.
export default function Head() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = findPage(pathname);
    const { title, description } = page || NOT_FOUND;
    const set = (selector, name, value) => document.head.querySelector(selector)?.setAttribute(name, value);
    document.title = title;
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    if (!page) return;
    set('link[rel="canonical"]', 'href', canonical(page));
    set('meta[property="og:url"]', 'content', canonical(page));
    set('meta[property="og:image"]', 'content', shareImage(page));
    const data = document.getElementById('structured-data');
    if (data) data.textContent = JSON.stringify(structuredData(page));
  }, [pathname]);
  return null;
}
