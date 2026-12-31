# Keyblocks website (React)

React 18 + Vite + React Router. Every page is also saved as ready HTML, so Google can read it without running JavaScript.

## Run and build
Needs Node 20.19 or newer.

    npm install
    npm run dev            # local development
    npm run build          # dist/         -> keyblocksstrategy.com
    npm run build:newweb   # dist-newweb/  -> keyblocksstrategy.com/newweb/ (hidden from Google)

## Put it online
- Hostinger, preview: upload the contents of `dist-newweb/` into `public_html/newweb/`.
- Hostinger, live: upload the contents of `dist/` into `public_html/`. Include the hidden `.htaccess` file and merge it with the one already there.
  This replaces the old PHP pages: their addresses start redirecting to the new pages.
- Vercel: import this folder. `vercel.json` has the settings and redirects.

## Where things are
- `src/routes.js`: every URL, page title and Google description
- `src/pages/`: one file per page
- `src/components/`: header, footer, free-audit banner, WhatsApp and call-back buttons
- `src/styles/`: one CSS file per page, plus `shared.css`
- `public/images/`: images, renamed from their descriptions
- `scripts/htaccess.mjs`: redirects from the old addresses (`vercel.json` holds the same list for Vercel)

## Before going live
The three forms (free audit, call-back popup, job application) show a thank-you message but do not send anything yet, as in the original design.
They are in `src/pages/FreeAudit.jsx`, `src/components/SitePage.jsx` (`flo`) and `src/pages/Careers.jsx`.
