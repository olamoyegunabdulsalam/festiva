// Content audit: node scripts/test-content.js   (or: npm run test:content)
// Checks the libraries and then walks every day from the cutover to 2031 against rules that are written independently of the engine.
import { LIB, THEMES } from '../src/data/library.js'
import { lintLibrary } from '../src/lib/validate.js'
import { norm, toks, sim, textSim, frameClass, prep } from '../src/lib/text.js'
import { reflectionFor } from '../src/data/content.js'
import { contentKeyOf, CUTOVER, _timeline } from '../src/lib/engine.js'
let fail = 0; const ok = (c, m) => { console.log(`${c ? 'PASS' : 'FAIL'}  ${m}`); if (!c) fail++ }
const days = (a, b) => { const o = []; for (let t = Date.parse(a); t <= Date.parse(b); t += 864e5) o.push(new Date(t).toISOString().slice(0, 10)); return o }

// 1. library lint
const { errors, warns } = lintLibrary(LIB)
ok(!errors.length, `library lint: ${Object.values(LIB).reduce((n, l) => n + l.length, 0)} entries, ${errors.length} errors, ${warns.length} warnings`)
errors.forEach(e => console.log('   error:', e)); warns.forEach(w => console.log('   warn: ', w))

// 2. the example from the brief must be recognised as the same message
const a = 'Gratitude is the feast that turns an ordinary table into a celebration.', b = 'Give gratitude freely: it is the feast that turns an ordinary table into a celebration.'
ok(textSim(a, b) >= 0.9, `reworded duplicate detected (similarity ${textSim(a, b).toFixed(2)})`)
ok(frameClass(b) === 'give-freely' && frameClass('Remember this season that hope is light.') === 'remember', 'stock sentence frames recognised')

// 3. walk the calendar
const END = '2031-12-31', D = days('2026-12-04', END), R = D.map(d => ({ d, x: reflectionFor(d), k: contentKeyOf(d) }))
const run = R.filter(r => r.d >= CUTOVER), bad = {}, bump = (k, m) => (bad[k] ||= []).push(m)
for (let i = 0; i < R.length; i++) { const r = R[i]; if (r.d < CUTOVER) continue
  const e = r.x, P = prep(e); if (!e.id) { bump('no id', r.d); continue }
  if (e.key !== r.k) bump('wrong celebration', r.d + ' ' + e.key + ' vs ' + r.k)
  if (!THEMES[e.key].includes(e.c)) bump('theme outside celebration', r.d)
  if (e.q.length > 90 || e.r.length > 96) bump('too long for cards', r.d)
  for (let j = Math.max(0, i - 30); j < i; j++) { const h = R[j].x, age = i - j, H = prep(h)
    if (norm(h.q) === norm(e.q)) bump('exact duplicate within 30 days', `${R[j].d} / ${r.d}`)
    if (age <= 5 && h.c === e.c) bump('same theme within 5 days', `${R[j].d} / ${r.d} ${e.c}`)
    if (age <= 14 && sim(H.qt, P.qt) >= 0.45) bump('same central message within 14 days', `${R[j].d} / ${r.d}`)
    if (age <= 14 && sim(H.rt, P.rt) >= 0.5) bump('same suggested action within 14 days', `${R[j].d} / ${r.d}`)
    if (age <= 7 && P.fc && P.fc === H.fc) bump('same sentence frame within 7 days', `${R[j].d} / ${r.d}`) }
  if (i >= 2 && R[i - 1].x.style && R[i - 1].x.style === e.style && R[i - 2].x.style === e.style) bump('style x3 in a row', r.d) }
ok(run.length > 1800, `${run.length} days audited (${CUTOVER} to ${END})`)
for (const k of ['no id', 'wrong celebration', 'theme outside celebration', 'too long for cards', 'exact duplicate within 30 days', 'same theme within 5 days', 'same central message within 14 days', 'same suggested action within 14 days', 'same sentence frame within 7 days', 'style x3 in a row']) { ok(!bad[k], `${k}: ${bad[k] ? bad[k].length + ' (e.g. ' + bad[k].slice(0, 3).join('; ') + ')' : 0}`) }
let tiers = [0, 0, 0, 0]; for (let Y = 2026; Y <= 2031; Y++) for (const p of _timeline(Y, null).picks.values()) tiers[p.tier]++
ok(tiers[1] + tiers[2] + tiers[3] === 0, `every pick cleared the strictest rule tier (tiers 0/1/2/3 = ${tiers.join('/')})`)
const used = {}; run.forEach(r => used[r.x.id] = (used[r.x.id] || 0) + 1)
const gap = {}; run.forEach((r, i) => { const L = run.slice(0, i).map(x => x.x.id).lastIndexOf(r.x.id); if (L >= 0) gap[r.x.key] = Math.min(gap[r.x.key] ?? 1e9, i - L) }); console.log('   shortest gap between repeats of an entry (days):', JSON.stringify(gap))
console.log(`   entries used: ${Object.keys(used).length} of ${Object.values(LIB).flat().length}; most repeated: ${Math.max(...Object.values(used))}x in 5 years`)

// 4. determinism: a second, independent engine instance must produce identical output
const E2 = await import('../src/lib/engine.js?fresh=1'), C2 = await import('../src/data/content.js?fresh=1')
ok(run.every(r => JSON.stringify(C2.reflectionFor(r.d)) === JSON.stringify(r.x)) && days('2026-12-18', '2027-01-07').every(d => JSON.stringify(reflectionFor(d)) === JSON.stringify(reflectionFor(d))), 'same date gives identical content on repeat and on a fresh instance')

// 5. history is untouched
const legacyKnown = { '2026-12-11': 'Give gratitude freely: it is the feast that turns an ordinary table into a celebration.', '2026-12-17': 'Remember this season that kindness is the one gift that never needs wrapping.' }
ok(Object.entries(legacyKnown).every(([d, q]) => reflectionFor(d).q === q), 'dates before the cutover still return the original text')

// 6. december 18 vs december 11
const d11 = reflectionFor('2026-12-11'), d18 = reflectionFor('2026-12-18')
console.log('\nDec 11:', JSON.stringify(d11), '\nDec 18:', JSON.stringify(d18))
ok(d18.q !== d11.q && textSim(d18.q, d11.q) < 0.2 && textSim(d18.r, d11.r) < 0.2, `Dec 18 differs from Dec 11 (quote similarity ${textSim(d18.q, d11.q).toFixed(2)}, action ${textSim(d18.r, d11.r).toFixed(2)})`)
ok(d18.c === 'Gratitude' && !/feast|table|celebrat/i.test(d18.q + d18.r), 'Dec 18 is a new angle on gratitude without the table/feast image')
ok(![11, 12, 13, 14, 15, 16, 17].some(n => textSim(d18.q, reflectionFor('2026-12-' + n).q) >= 0.3), 'Dec 18 does not echo any of the previous week')

// 6b. moveable feasts resolve to the right days
const easterDays = y => days(`${y}-03-01`, `${y}-04-30`).filter(d => contentKeyOf(d) === 'easter')
ok(easterDays(2027)[0] === '2027-03-21' && easterDays(2027).at(-1) === '2027-03-29' && easterDays(2028)[0] === '2028-04-09', 'Easter window = Palm Sunday to Easter Monday (2027: Mar 21-29, 2028: Apr 9-17)')
ok(contentKeyOf('2027-03-09') === 'eid' && contentKeyOf('2027-03-11') === 'eid' && contentKeyOf('2027-03-12') !== 'eid' && contentKeyOf('2027-03-08') !== 'eid', 'Eid al-Fitr window = 1-3 Shawwal (2027: Mar 9-11)')
// 6c. text fits the card designs: compare with the longest text the old generator ever produced
{ const L = days('2026-01-01', '2026-12-17').map(d => reflectionFor(d)), mq = Math.max(...L.map(x => x.q.length)), mr = Math.max(...L.map(x => x.r.length)), N = run.map(r => r.x), nq = Math.max(...N.map(x => x.q.length)), nr = Math.max(...N.map(x => x.r.length))
  console.log(`   longest quote: old ${mq} / new ${nq}   longest reflection: old ${mr} / new ${nr}   new reflections over 80 chars: ${N.filter(x => x.r.length > 80).length}/${N.length}`)
  ok(nq <= mq, 'no new quote is longer than the longest quote the card designs already handle') }
// 7. every celebration, sampled
console.log('')
for (const d of ['2027-01-02', '2027-02-14', '2027-02-25', '2027-03-10', '2027-03-24', '2027-03-28', '2027-06-15', '2027-10-28', '2027-12-12', '2027-12-25', '2027-12-28']) { const x = reflectionFor(d); console.log(`${d}  [${contentKeyOf(d).padEnd(9)}] ${x.c.padEnd(14)} ${x.q}\n${' '.repeat(38)}→ ${x.r}`) }
const keys = new Set(R.filter(r => r.d >= CUTOVER).map(r => r.k)); ok(['christmas', 'newyear', 'valentine', 'ramadan', 'eid', 'easter', 'halloween', 'after'].every(k => keys.has(k)), `all 8 celebrations occur and resolve (${[...keys].join(', ')})`)
console.log(fail ? `\n${fail} CHECK(S) FAILED` : '\nALL CHECKS PASSED'); process.exit(fail ? 1 : 0)
