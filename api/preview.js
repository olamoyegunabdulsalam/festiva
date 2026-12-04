// Serves the normal app page with link-preview tags (what WhatsApp, iMessage, Facebook etc. show when a link is pasted).
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
export default async function handler(req, res) {
  const origin = `https://${req.headers['x-forwarded-host'] || req.headers.host}`, { slug, c } = req.query
  let g = null
  try {
    if (/^[A-Za-z0-9]{8}$/.test(slug || '')) { const { sql } = await import('./_lib.js'); const [r] = await sql`SELECT recipient_name,sender_name FROM greetings WHERE slug=${slug} AND (expires_at IS NULL OR expires_at>now())`; if (r) g = [r.sender_name, r.recipient_name] }
    else if (c) { const d = JSON.parse(Buffer.from(String(c), 'base64url').toString('utf8')); g = [String(d.s).slice(0, 40), String(d.r).slice(0, 40)] }
  } catch {}
  const title = g ? `${g[0]} sent a greeting card for ${g[1]}` : 'Festiva: Celebrate Every Moment', desc = g ? 'Tap to open your personalised greeting card.' : 'Daily inspiration and personalised greeting cards for every festive season.'
  let html = ''; try { html = await (await fetch(`${origin}/index.html`)).text() } catch {}
  if (!html) { res.statusCode = 302; res.setHeader('Location', '/'); return res.end() }
  const url = origin + req.url.replace(/^\/api\/preview.*/, '/'), meta = `<meta property="og:site_name" content="Festiva"/><meta property="og:type" content="website"/><meta property="og:title" content="${esc(title)}"/><meta property="og:description" content="${esc(desc)}"/><meta property="og:image" content="${origin}/og.png"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta name="twitter:card" content="summary_large_image"/>`
  html = html.replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`).replace('</head>', meta + '</head>')
  res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400'); res.status(200).send(html)
}
