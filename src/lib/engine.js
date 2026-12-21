// Daily reflection engine. Deterministic: a date always maps to the same reflection, for every visitor, on every reload.
// How it works:
//  1. contentKeyOf(date) decides which celebration's library the date draws from.
//  2. A "timeline" (Jan 8 -> next Jan 7) is built once per year by walking the days in order and picking an entry per day.
//     Each pick must pass static validation and the repetition rules in validate.js against the picks just before it.
//  3. Each pick comes from the least-recently-used part of that celebration's library, so an entry only returns after most of the library has been seen.
//  4. The same seeded tie-break is used everywhere, so the result never depends on who visits or when.
import { seasonForIso } from './season.js'
import { LIB, PINS } from '../data/library.js'
import { prep } from './text.js'
import { staticIssues, historyIssue, TIERS } from './validate.js'

export const CUTOVER = '2026-12-18' // dates before this keep the old generator, so shared links to them never change
const DAY = 864e5, isoOf = t => new Date(t).toISOString().slice(0, 10), dayNo = iso => Math.floor(Date.parse(iso) / DAY)
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0) / 4294967296 }

// ---- which celebration is this date? -------------------------------------------------------------
const keyMemo = new Map()
export function contentKeyOf(iso) {
  let k = keyMemo.get(iso); if (k) return k
  const md = iso.slice(5); k = seasonForIso(iso).key // same rule as the website theme: Eid, Easter and Ramadan follow the real calendar
  if (k === 'newyear' && md >= '12-26' && md <= '12-31' && dayNo(iso) % 2) k = 'christmas' // late December: wishes for both (same rule as before)
  keyMemo.set(iso, k); return k
}

// ---- building a year ---------------------------------------------------------------------------------
const legacyRec = (iso, legacy) => { const x = legacy(iso); return { id: null, key: 'legacy', theme: x.c, q: x.q, r: x.r, style: '', tone: '', act: '' } }
function penalty(e, hist, jitterKey) {
  const P = prep(e); let p = 0
  for (let i = hist.length - 1, age = 1; i >= 0 && age <= 12; i--, age++) { const h = hist[i], H = prep(h)
    if (age <= 2 && e.style && e.style === h.style) p += age === 1 ? 3 : 1.5
    if (age <= 2 && e.tone && e.tone === h.tone) p += age === 1 ? 1.5 : 0.7
    if (age <= 3 && e.act && e.act === h.act) p += age === 1 ? 3 : 1.2
    if (age <= 4 && P.f1 === H.f1) p += 1.5
    if (age <= 2 && P.sh === H.sh) p += 1
    p += e.theme === h.theme ? (13 - age) / 12 * 2 : 0
    if (age <= 8) for (const m of P.m) if (H.m.has(m)) p += (9 - age) / 8 * 1.5 }
  return p + hash(jitterKey + '|' + e.id) * 0.9
}
function choose(key, iso, hist, last, Y) {
  const lib = LIB[key].filter(e => !staticIssues(e).length), jk = `${Y}|${iso}`
  const lru = [...lib].sort((a, b) => (last[a.id] ?? -1) - (last[b.id] ?? -1) || hash(jk + a.id) - hash(jk + b.id))
  const K = Math.max(10, Math.ceil(lib.length * 0.3))
  for (const src of [lru.slice(0, K), lru]) for (const t of TIERS) {
    const ok = src.filter(e => !historyIssue(e, hist, t))
    if (ok.length) return { e: ok.reduce((a, b) => penalty(a, hist, jk) <= penalty(b, hist, jk) ? a : b), tier: TIERS.indexOf(t) } }
  return { e: lru[0], tier: 3 } // every rule exhausted: only possible with a tiny library; the test suite fails if it ever happens
}
const years = new Map()
function timeline(Y, legacy) {
  if (years.has(Y)) return years.get(Y)
  const prev = Y > 2026 ? timeline(Y - 1, legacy).end : { last: {}, n: {}, hist: [] }
  const last = Object.fromEntries(Object.keys(LIB).map(k => [k, { ...(prev.last[k] || {}) }])), n = { ...prev.n }, hist = [...prev.hist], picks = new Map()
  const t0 = Date.parse(`${Y}-01-08`), t1 = Date.parse(`${Y + 1}-01-07`), cut = Date.parse(CUTOVER)
  for (let t = Math.max(t0, cut - 30 * DAY); t <= t1; t += DAY) { const iso = isoOf(t)
    if (t < cut) { hist.push(legacyRec(iso, legacy)); continue }
    const key = contentKeyOf(iso), pin = LIB[key].find(e => e.id === PINS[iso]); let e = pin, tier = 0
    if (!pin) ({ e, tier } = choose(key, iso, hist, last[key], Y))
    last[key][e.id] = n[key] = (n[key] ?? -1) + 1; hist.push(e); picks.set(iso, { ...e, tier, pinned: !!pin }) }
  return years.set(Y, { picks, end: { last, n, hist: hist.slice(-30) } }).get(Y)
}
const valid = iso => /^\d{4}-\d{2}-\d{2}$/.test(iso) && !isNaN(Date.parse(iso))
// Public: same shape the app already uses ({ q, r, c }) plus a few extra fields. `legacy` is the old generator, used for dates before CUTOVER.
export function pick(iso, legacy) {
  if (!valid(iso) || iso < CUTOVER) return legacy(iso)
  const md = iso.slice(5), Y = md >= '01-08' ? +iso.slice(0, 4) : +iso.slice(0, 4) - 1, p = timeline(Y, legacy).picks.get(iso)
  return p ? { q: p.q, r: p.r, c: p.theme, id: p.id, key: p.key, style: p.style, tone: p.tone, act: p.act } : legacy(iso)
}
export const _timeline = timeline // for tests
