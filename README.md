# Festiva

**Celebrate Every Moment.**

Festiva is a seasonal celebration web app. Visitors get a daily reflection, a daily challenge, a countdown to the current celebration, and a personalised greeting card creator with downloadable images and shareable links. There are no accounts and no logins.

The theme changes automatically by date (Africa/Lagos time): Christmas, New Year, and a post-season state. The season config also supports other celebrations such as Valentine's, Ramadan and Halloween.

## Features

- Seasonal theme engine with automatic switching by date
- Countdown to the current celebration
- Daily Season Reflection, with an archive, save, copy, share, and image download
- Daily festive challenge, with completion history stored in the browser
- Greeting card creator with templates and tones, PNG download, and unique share links
- Recipient page for opened greeting links
- Saved items stored in the browser (localStorage)
- Private admin analytics dashboard


## Tech stack

- React and Vite
- Tailwind CSS v4 (`@tailwindcss/vite`, no PostCSS)
- Neon PostgreSQL, accessed from server-side code only
- Vercel hosting and serverless functions (`/api`)
- `html-to-image` for card exports
- `react-icons` for interface icons



## Daily reflections

Dates before 2026-12-18 use the original generator (so old shared links never change). From that date, `src/lib/engine.js` picks from the hand-written libraries in `src/data/library.js`.

- **Deterministic:** a date always gives the same reflection for everyone. No randomness at request time, no external AI service.
- **Add content:** append an entry to the right celebration in `library.js` (never rename or reuse an `id`). Run `npm run test:content`; it fails if an entry is too long, off-season, too similar to another, or if any day to 2031 would repeat a message, theme, action or sentence frame.
- **Freeze or choose a date:** add `'YYYY-MM-DD': 'celebration/id'` to `PINS`. Do this for any date you have already shared before editing the library.
- **Eid al-Fitr and Easter** are detected automatically (Umm al-Qura calendar; Western Easter). The website theme and countdowns in `season.js` are unchanged.

## SEO

- **One file controls it:** `src/seo/data.js` holds page titles, descriptions, the celebration pages (wishes, FAQs) and structured data. Edit text there.
- **Real pages for search engines:** `npm run build` runs `vite build` and then `scripts/prerender.js`, which writes `dist/<page>/index.html` (own title, description, canonical, share tags, JSON-LD and readable text), `sitemap.xml` and `robots.txt`.
- **Set your address:** add `SITE_URL` (for example `https://festiva.buildwithabdul.name.ng`) in Vercel environment variables. Optional: `VITE_GOOGLE_VERIFICATION` (Search Console HTML-tag token) and `VITE_PORTFOLIO_URL` (your portfolio, used on the About page and in structured data).
- **Private pages:** greeting links, shared quote links, `/card`, `/quote` and `/saved` are `noindex` (meta tag and `X-Robots-Tag` header).
- **Add a celebration page:** add an object to `FESTIVALS` in `src/seo/data.js`, then add its slug to the `slugs` list of rewrites in `vercel.json`.

## Design system (one Festiva all year)

- **Permanent brand tokens** in `src/index.css` (`:root`): Deep Burgundy `#741B26`, Warm Ivory `#F8F1E6`, Champagne Gold `#D6A84F`, Warm Charcoal `#292322`. The page background, text, header, footer, links and buttons use only these, in every season.
- **Seasonal tokens** (`--s1`, `--s2`, set per `[data-theme=...]`) are for decoration only: artwork, particles, soft glow, card templates. Never use them for backgrounds, text or buttons.
- Header: `src/components/Header.jsx`. Footer: `src/components/Footer.jsx`.

## Greeting cards and wishes

- **Card messages** (Occasion -> Tone -> messages): `src/data/cardMessages.js`. Append only. Checked by `npm run test:cards`.
- **Wishes pages** (Celebration -> Category -> wishes): `src/seo/wishes.js`. A separate collection on purpose.
- Old `/c/...` links keep their original wording: new codes carry a library version, old ones use the original generator.
- Eid and Easter are real seasons (theme, countdown, templates, reflections), found by date rules each year (`src/lib/moveable.js`).

## Owner settings (Vercel -> Environment Variables)

`VITE_BUYMEACOFFEE_URL` (footer Support link and the note after a card is made; hidden when empty), `VITE_CONTACT_EMAIL`, `VITE_PORTFOLIO_URL`, `SITE_URL`, `VITE_GOOGLE_VERIFICATION`. See `.env.example`. After updating, run `npm run db:setup` once to create the `feedback` and `rate_limits` tables (additive, existing tables are untouched).

## Tests

`npm test` runs the content audit, the card-library tests and the API tests.
