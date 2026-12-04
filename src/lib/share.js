import { vid } from './analytics.js'
const b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const unb64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))
export const dec = c => { try { const d = JSON.parse(unb64(c)); return { recipient_name: String(d.r).slice(0, 40), sender_name: String(d.s).slice(0, 40), message: String(d.m).slice(0, 700), template_id: String(d.t) } } catch { return null } }
// Short link when the database is up; otherwise a self-contained link that needs no server storage, so sharing never fails.
export async function makeLink(g) {
  try { const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 3500)
    const r = await fetch('/api/greetings', { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', 'x-vid': vid() || '' }, body: JSON.stringify(g) }); clearTimeout(t)
    if (r.ok) { const { slug } = await r.json(); if (slug) return `${location.origin}/greeting/${slug}` } } catch {}
  return `${location.origin}/card?c=${b64(JSON.stringify({ r: g.recipient, s: g.sender, m: g.message, t: g.template }))}`
}
