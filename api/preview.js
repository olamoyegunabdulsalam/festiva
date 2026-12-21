// Serves the normal app page with link-preview tags: what WhatsApp, LinkedIn, Instagram, iMessage etc. show when a Festiva link is pasted.
import { parseCard, parseQuote } from '../src/lib/codec.js'
import { metaFor } from '../src/seo/data.js'
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
export default async function handler(req, res) {
  const origin = `https://${req.headers['x-forwarded-host'] || req.headers.host}`, { slug, c, r, d, s } = req.query
  const home = metaFor('/'); let title = home.title, desc = home.description, img = `${origin}/og.png`, priv = !!(req.query.p || slug || c || r || d) // personal pages (greetings, shared quotes, /card, /quote) are always private, even if the lookup below fails
  try {
    let g = null
    if (/^[A-Za-z0-9]{8}$/.test(slug || '')) { const { sql } = await import('./_lib.js'); const [row] = await sql`SELECT recipient_name,sender_name,template_id FROM greetings WHERE slug=${slug} AND (expires_at IS NULL OR expires_at>now())`; if (row) g = { r: row.recipient_name, s: row.sender_name, k: row.template_id } }
    else if (c) { const x = parseCard(c); if (x) g = { r: x.r, s: x.s, k: x.template } }
    if (g) { priv = true; title = `${g.s} sent a greeting card for ${g.r}`; desc = 'Tap to open your personalised greeting card.' // the message stays a surprise
      img = `${origin}/api/og?${new URLSearchParams({ type: 'g', r: g.r, s: g.s, k: g.k })}` }
    const q = r ? parseQuote(r) : /^\d{4}-\d{2}-\d{2}$/.test(d || '') ? { date: d, style: +s || 0 } : null
    if (q) { priv = true; const { reflectionFor } = await import('../src/data/content.js'), it = reflectionFor(q.date); title = `${it.c}: a daily reflection from Festiva`; desc = it.q; img = `${origin}/api/og?${new URLSearchParams({ type: 'q', d: q.date })}` }
  } catch {}
  let html = ''; try { html = await (await fetch(`${origin}/index.html`)).text() } catch {}
  if (!html) { res.statusCode = 302; res.setHeader('Location', '/'); return res.end() }
  const meta = `<meta property="og:site_name" content="Festiva"/><meta property="og:type" content="website"/><meta property="og:title" content="${esc(title)}"/><meta property="og:description" content="${esc(desc)}"/><meta property="og:image" content="${esc(img)}"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:image" content="${esc(img)}"/>`
  html = html.replace(/<meta (?:property="og:|name="twitter:)[^>]*>/g, '') // the page may already carry default share tags: replace, never duplicate
  // personal pages (greeting cards, shared quotes) must stay out of search results and keep no canonical / structured data of the home page
  if (priv) { html = html.replace(/<link rel="canonical"[^>]*>/g, '').replace(/<script[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/g, '').replace(/<meta name="robots"[^>]*>/g, '').replace('</head>', '<meta name="robots" content="noindex,nofollow"/></head>'); res.setHeader('X-Robots-Tag', 'noindex, nofollow') }
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`).replace('</head>', meta + '</head>')
  res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400'); res.status(200).send(html)
}
