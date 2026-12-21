import { vid } from './analytics.js'; import { compose } from './greeting.js'; import { cardCode, parseCard, quoteCode } from './codec.js'
export const dec = c => { const x = parseCard(c); return x && { recipient_name: x.r, sender_name: x.s, message: x.message ?? compose(x.occasion, x.tone, x.extra, x.v, x.ver), template_id: x.template } }
// Greeting link: short database link (/g/Ab3dE5fG) when the server is up, otherwise a short self-contained link (/c/...) so copying never fails.
export async function makeLink(g) {
  try { const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 3500)
    const r = await fetch('/api/greetings', { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', 'x-vid': vid() || '' }, body: JSON.stringify(g) }); clearTimeout(t)
    if (r.ok) { const { slug } = await r.json(); if (slug) return `${location.origin}/g/${slug}` } } catch {}
  return `${location.origin}/c/${cardCode(g)}`
}
export const quoteLink = (date, style) => `${location.origin}/r/${quoteCode(date, style)}`
export async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true } catch {}
  const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select()
  let ok = false; try { ok = document.execCommand('copy') } catch {} a.remove(); return ok
}
