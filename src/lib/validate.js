// Validation for daily reflections: static checks (library quality, season relevance) and history checks (repetition).
import { THEMES } from '../data/library.js'
import { norm, sim, textSim, prep } from './text.js'
export const LIM = { qMin: 24, qMax: 90, rMin: 30, rMax: 84, themeMax: 14 } // keeps text inside the existing card designs
const BANNED = { // vocabulary that belongs to another celebration
  christmas: /\b(ramadan|eid|easter|halloween|valentine|new year)\b/i, newyear: /\b(christmas|santa|ramadan|eid|easter|halloween|valentine)\b/i,
  valentine: /\b(christmas|santa|ramadan|eid|easter|halloween|new year)\b/i, ramadan: /\b(christmas|santa|easter|halloween|valentine|new year)\b/i,
  eid: /\b(christmas|santa|ramadan|easter|halloween|valentine|new year)\b/i, easter: /\b(christmas|santa|ramadan|eid|halloween|valentine|new year)\b/i,
  halloween: /\b(christmas|santa|ramadan|eid|easter|valentine|new year)\b/i, after: /\b(christmas|santa|ramadan|eid|easter|halloween|valentine|new year|resolution)\b/i }
const CLICHE = /\b(journey|embrace|unleash|tapestry|in a world|magic of|at the end of the day|every moment counts|best version|live your best|dream big|follow your heart|sky is the limit|meant to be|good vibes)\b/i
const VERB = /\b(write|tell|send|ask|call|thank|give|make|take|pick|choose|find|name|list|notice|think|recall|spend|set|try|put|plan|invite|share|offer|visit|greet|check|start|begin|close|clear|cook|draw|sketch|sing|play|dance|wear|read|listen|sit|walk|rise|rest|pause|breathe|look|remember|decide|reach|hold|learn|join|volunteer|host|leave|tuck|record|introduce|mark|pack|compliment|reply|answer|apologise|admit|decline|imagine|describe|explain|carry|trace|catch|speak|show|treat|lay|meet|say|use|revisit|contact|move|tidy|open|reread|keep|log|tally|plan|put|let|enjoy|complete|note|delay|slow|wish|greet|cancel|rewrite|shrink|do|be|mention|stay|gather|sketch|invent|carve|paint|decorate|compare|tell|change|fetch|repeat|wait|restart|retry|ask|offer|sing|learn|pack)\b/i
const memo = new WeakMap()
// Quality gate every entry must pass before it can be selected. Returns a list of problems (empty = fine).
export function staticIssues(e) {
  let out = memo.get(e); if (out) return out; out = []
  const w = (e.q + ' ' + e.r), P = prep(e)
  if (e.q.length < LIM.qMin || e.q.length > LIM.qMax) out.push('quote length')
  if (e.r.length < LIM.rMin || e.r.length > LIM.rMax) out.push('reflection length')
  if (e.theme.length > LIM.themeMax) out.push('theme too long')
  if (!(THEMES[e.key] || []).includes(e.theme)) out.push('theme not in this celebration')
  if (BANNED[e.key]?.test(w)) out.push('vocabulary from another celebration')
  if (!/[.?!”]$/.test(e.q) || !/[.?!]$/.test(e.r)) out.push('missing end punctuation')
  if (/\s{2,}|\s[,.;:!?]/.test(w)) out.push('spacing')
  if (CLICHE.test(w)) out.push('cliche')
  if (/\b(\w+)\s+\1\b/i.test(w)) out.push('repeated word')
  const words = norm(w).split(' '); if (Math.max(...words.map(x => x.length)) > 14) out.push('very long word'); if (words.join('').length / words.length > 5.6) out.push('heavy vocabulary')
  if (sim(P.qt, P.rt) >= 0.5) out.push('reflection restates quote')
  if (!VERB.test(e.r) && !/\?$/.test(e.r)) out.push('reflection has no action')
  memo.set(e, out); return out
}
// Repetition rules, loosest last. A candidate must clear one tier against the recent history (newest last).
export const TIERS = [{ theme: 6, q: 0.45, r: 0.5, frame: 7, open: 3, look: 14, run: 1 }, { theme: 3, q: 0.55, r: 0.6, frame: 3, open: 1, look: 14, run: 1 }, { theme: 1, q: 0.7, r: 0.7, frame: 1, open: 0, look: 10, run: 0 }]
export function historyIssue(e, hist, t) {
  const P = prep(e), n = hist.length
  if (t.run && e.style && n > 1 && hist[n - 1].style === e.style && hist[n - 2].style === e.style) return 'same style three times running'
  for (let i = hist.length - 1, age = 1; i >= 0; i--, age++) {
    const h = hist[i], H = prep(h)
    if (age <= 30 && P.qn === H.qn) return 'exact duplicate'
    if (age <= t.theme && e.theme.toLowerCase() === String(h.theme).toLowerCase()) return 'theme used recently'
    if (age <= t.look && sim(P.qt, H.qt) >= t.q) return 'same central message'
    if (age <= t.look && sim(P.rt, H.rt) >= t.r) return 'same suggested action'
    if (age <= t.frame && P.fc && P.fc === H.fc) return 'repeated sentence frame'
    if (age <= t.open && P.f2 === H.f2) return 'repeated opening'
  }
  return null
}
// Whole-library audit (used by scripts/test-content.js)
export function lintLibrary(LIB) {
  const errors = [], warns = [], seen = new Map(), all = []
  for (const [key, lib] of Object.entries(LIB)) {
    const ids = new Set(), themes = {}, fc = {}, vocab = {}
    for (const e of lib) {
      if (ids.has(e.id)) errors.push(`${e.id}: duplicate id`); ids.add(e.id)
      for (const i of staticIssues(e)) errors.push(`${e.id}: ${i}`)
      const n = norm(e.q); if (seen.has(n)) errors.push(`${e.id}: exact duplicate of ${seen.get(n)}`); seen.set(n, e.id)
      themes[e.theme] = (themes[e.theme] || 0) + 1; const c = prep(e).fc; if (c) fc[c] = (fc[c] || 0) + 1
      for (const x of prep(e).qt) vocab[x] = (vocab[x] || 0) + 1; all.push(e) }
    for (const t of THEMES[key]) if (!themes[t]) errors.push(`${key}: theme "${t}" has no entries`)
    for (const [t, n] of Object.entries(themes)) if (n > Math.ceil(lib.length * 0.2) && lib.length > 12) errors.push(`${key}: theme "${t}" has ${n} of ${lib.length} entries`)
    for (const [c, n] of Object.entries(fc)) if (n > Math.max(1, lib.length * 0.05)) errors.push(`${key}: sentence frame "${c}" used ${n} times`)
    for (const [w, n] of Object.entries(vocab)) if (n > Math.max(4, lib.length * 0.15)) warns.push(`${key}: word "${w}" appears in ${n}/${lib.length} quotes`)
    const starts = {}; for (const e of lib) { const f = prep(e).f1; starts[f] = (starts[f] || 0) + 1 }
    for (const [f, n] of Object.entries(starts)) if (n > Math.max(5, lib.length * 0.15)) warns.push(`${key}: ${n} quotes start with "${f}"`)
    const st = {}; for (const e of lib) st[e.style] = (st[e.style] || 0) + 1; if (Object.keys(st).length < 5) errors.push(`${key}: only ${Object.keys(st).length} writing styles`); for (const [x, c] of Object.entries(st)) if (c > lib.length * 0.45 && lib.length > 12) warns.push(`${key}: writing style "${x}" is ${c}/${lib.length} of the library`)
  }
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const s = sim(prep(all[i]).qt, prep(all[j]).qt); if (s >= 0.4) (s >= 0.5 ? errors : warns).push(`${all[i].id} ~ ${all[j].id}: quotes ${Math.round(s * 100)}% alike`) }
  return { errors, warns }
}
export { textSim }
