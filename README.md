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
- `src/styles/type.css`: the 2 fonts and 3 text styles used by the whole site
- `src/styles/`: one CSS file per page, plus `shared.css`
- `public/images/`: images, renamed from their descriptions
- `scripts/htaccess.mjs`: redirects from the old addresses (`vercel.json` holds the same list for Vercel)

## Leads
The three forms (free audit, call-back popup, job application) post to `public/api/lead.php`.
- Saved on the server, outside `public_html`: `keyblocks-leads/leads.csv` (resumes in `keyblocks-leads/resumes/`)
- Emailed to the address at the top of `lead.php`
- Email goes through the mail account in `keyblocks-leads/mail-settings.php` on the server. Never put that file in Git
- If an email fails, the reason is in `keyblocks-leads/mail-errors.log`
- Needs PHP 7.4 or newer, so the forms work on Hostinger but not on Vercel or `npm run dev`
