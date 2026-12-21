// Runs after `vite build` (see package.json). Turns the single-page app into real, crawlable pages:
//   dist/<page>/index.html  with its own <title>, description, canonical, share tags, structured data and readable text,
//   dist/sitemap.xml and dist/robots.txt.
// The text is placed inside #root; React replaces it as soon as the app loads, so visitors see the normal app.
import fs from 'node:fs'
import { SITE_URL, PAGES, PUBLIC_PATHS, FESTIVALS, festival, metaFor, OG_IMAGE, BRAND, GOOGLE_VERIFICATION, OWNER } from '../src/seo/data.js'
const DIST = 'dist', esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
if (!fs.existsSync(`${DIST}/index.html`)) { console.error('prerender: dist/index.html not found. Run `vite build` first.'); process.exit(1) }
const template = fs.readFileSync(`${DIST}/index.html`, 'utf8')
const a = (href, t) => `<a href="${href}">${esc(t)}</a>`, ul = items => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`
const nav = `<nav aria-label="Main">${[['/', 'Home'], ['/daily', 'Daily'], ['/festivals', 'Wishes'], ['/create', 'Create a Greeting'], ['/about', 'About'], ['/feedback', 'Feedback'], ['/contact', 'Contact'], ['/privacy', 'Privacy Policy']].map(([h, t]) => a(h, t)).join(' · ')}</nav>`
const festLinks = list => `<h2>Explore more celebrations</h2>${ul(list.map(f => a('/' + f.slug, f.name)))}`
function body(p) {
  const pg = PAGES[p], f = festival(p.slice(1)); let x = `<p>${a('/', BRAND)}</p>${nav}<h1>${esc(pg.h1)}</h1>`
  if (f) x += f.intro.map(t => `<p>${esc(t)}</p>`).join('') + `<p>${a(f.occasion ? `/create?occasion=${f.occasion}` : '/create', `Create a ${f.name} greeting`)}</p><h2>${esc(f.name)} wishes you can send</h2>${f.wishes.map(c => `<h3>${esc(c.label)}</h3>${ul(c.items.map(esc))}`).join('')}<h2>What to write in a ${esc(f.name)} card</h2>${ul(f.ideas.map(esc))}<h2>Frequently asked questions</h2>${f.faqs.map(([q, an]) => `<h3>${esc(q)}</h3><p>${esc(an)}</p>`).join('')}${festLinks(FESTIVALS.filter(o => o.slug !== f.slug))}`
  else if (p === '/festivals') x += `<p>${esc(pg.description)}</p>` + ul(FESTIVALS.map(o => `${a('/' + o.slug, o.name)}: ${esc(o.description)}`))
  else if (p === '/about') x += `<p>Festiva is a small web app for sending thoughtful greetings. It brings together personalised greeting cards, a daily reflection, a daily challenge and a theme that changes with the season.</p><p>Festiva was created by ${esc(OWNER.name)}.</p>`
  else x += `<p>${esc(pg.description)}</p>` + (p === '/' ? festLinks(FESTIVALS) : '')
  return `<main style="max-width:48rem;margin:0 auto;padding:1.25rem 1rem;line-height:1.6">${x}</main>`
}
function render(p) {
  const m = metaFor(p), og = (k, v) => `<meta property="${k}" content="${esc(v)}"/>`, tw = (k, v) => `<meta name="${k}" content="${esc(v)}"/>`
  const head = [tw('description', m.description), '<meta name="robots" content="index,follow"/>', `<link rel="canonical" href="${m.url}"/>`, GOOGLE_VERIFICATION && tw('google-site-verification', GOOGLE_VERIFICATION),
    og('og:site_name', BRAND), og('og:type', 'website'), og('og:title', m.title), og('og:description', m.description), og('og:url', m.url), og('og:image', OG_IMAGE), og('og:image:width', '1200'), og('og:image:height', '630'),
    tw('twitter:card', 'summary_large_image'), tw('twitter:title', m.title), tw('twitter:description', m.description), tw('twitter:image', OG_IMAGE),
    `<script id="seo-jsonld" type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>`].filter(Boolean).join('')
  let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`).replace(/<meta name="description"[^>]*>/, '')
  if (!html.includes('</head>') || !html.includes('<div id="root"></div>')) throw new Error('unexpected dist/index.html shape')
  return html.replace('</head>', head + '</head>').replace('<div id="root"></div>', `<div id="root">${body(p)}</div>`)
}
let ok = 0
for (const p of PUBLIC_PATHS) { try { const html = render(p), file = p === '/' ? `${DIST}/index.html` : `${DIST}${p}/index.html`; if (p !== '/') fs.mkdirSync(`${DIST}${p}`, { recursive: true }); fs.writeFileSync(file, html); ok++ } catch (e) { console.error(`prerender: ${p} failed: ${e.message}`); process.exit(1) } }
const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(`${DIST}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PUBLIC_PATHS.map(p => `  <url><loc>${metaFor(p).url}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`)
fs.writeFileSync(`${DIST}/robots.txt`, `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`prerender: ${ok} pages, sitemap.xml and robots.txt written for ${SITE_URL}`)
