// Short link codes. Used by the site AND by api/preview.js, so both always agree.
// OCC / TONE and the template list are APPEND-ONLY: old links point to positions in these lists.
import { TEMPLATES } from './greeting.js'
export const OCC = ['christmas', 'newyear', 'both', 'valentine', 'halloween', 'ramadan', 'everyday', 'eid', 'easter'], TONE = ['heartfelt', 'friendly', 'romantic', 'funny', 'professional'], TPL = Object.keys(TEMPLATES)
export const b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
export const unb64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))
// Greeting card without a database: only the choices are stored (names + 3 small numbers), the wording is rebuilt on open. ~35 characters.
export const cardCode = g => b64(JSON.stringify([g.recipient, g.sender, OCC.indexOf(g.occasion), TONE.indexOf(g.tone), g.variant || 0, g.extra || '', TPL.indexOf(g.template), 2])) // 8th item = library version. Codes without it were made before the curated library and keep their original wording
export function parseCard(code) {
  try { const d = JSON.parse(unb64(code))
    if (Array.isArray(d)) { const [r, s, o, t, v, x, k, ver] = d; if (!OCC[o] || !TONE[t] || !TPL[k]) return null; return { r: String(r).slice(0, 40), s: String(s).slice(0, 40), occasion: OCC[o], tone: TONE[t], v: +v || 0, ver: ver === 2 ? 2 : 1, extra: String(x || '').slice(0, 250), template: TPL[k] } }
    return { r: String(d.r).slice(0, 40), s: String(d.s).slice(0, 40), message: String(d.m).slice(0, 700), template: String(d.t) } // links made by the first version
  } catch { return null }
}
// Reflection links: day number in base 36 + design digit, e.g. /r/fuf2
export const quoteCode = (date, style) => Math.floor(Date.parse(date) / 864e5).toString(36) + (style | 0)
export function parseQuote(code) {
  const m = /^([0-9a-z]{3,5})([0-5])$/i.exec(code || ''); if (!m) return null
  const days = parseInt(m[1], 36); if (days < 10957 || days > 47482) return null
  return { date: new Date(days * 864e5).toISOString().slice(0, 10), style: +m[2] }
}
