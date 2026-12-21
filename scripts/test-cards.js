// npm run test:cards  -> checks the greeting-card message library and the shuffle behaviour
import { lintCards } from '../src/lib/validate-cards.js'
import { FESTIVALS } from '../src/seo/data.js'
import { messagesFor, nextVariant, compose, TEMPLATES, templatesFor } from '../src/lib/greeting.js'
import { OCC, TPL, cardCode, parseCard } from '../src/lib/codec.js'
let fail = 0; const ok = (c, m) => { console.log((c ? 'PASS  ' : 'FAIL  ') + m); if (!c) fail++ }
const wishes = FESTIVALS.flatMap(f => f.wishes.flatMap(c => c.items))
const { errors, count } = lintCards(wishes); errors.forEach(e => console.log('   error:', e))
ok(!errors.length, `message library: ${count} messages, ${errors.length} problems (length, occasion fit, duplicates, overlap with Wishes pages)`)
const OCCS = ['christmas', 'newyear', 'both', 'valentine', 'ramadan', 'eid', 'easter', 'halloween', 'everyday'], TONES = ['heartfelt', 'friendly', 'romantic', 'funny', 'professional']
ok(OCCS.every(o => TONES.every(t => messagesFor(o, t).length >= 5)), 'every occasion x tone has at least 5 messages (45 collections)')
ok(OCCS.every(o => templatesFor(o).length >= 1) && templatesFor('eid').length === 2 && templatesFor('easter').length === 2, 'every occasion has a card template (Eid and Easter have 2 each)')
// shuffle: no immediate repeat, and every message is shown within two rounds, for every collection, over many draws
let bad = 0, miss = 0
for (const o of OCCS) for (const t of TONES) { const n = messagesFor(o, t).length; let cur = nextVariant(o, t), seen = new Set([cur]), log = [cur]
  for (let i = 0; i < 400; i++) { const v = nextVariant(o, t, cur); if (v === cur) bad++; cur = v; log.push(v) }
  for (let s = 0; s + 2 * n <= log.length; s += n) if (new Set(log.slice(s, s + 2 * n)).size < n) miss++ }
ok(bad === 0, `shuffle never repeats the message already on screen (${OCCS.length * TONES.length} collections x 400 draws)`)
ok(miss === 0, 'shuffle shows every message in a collection before the cycle is complete')
// links: new codes carry the library version; old codes keep the exact old wording
const g = { recipient: 'Ade', sender: 'Tola', occasion: 'eid', tone: 'funny', variant: 3, extra: 'See you soon', template: 'eid-mubarak' }
const p = parseCard(cardCode(g)); ok(p && p.ver === 2 && p.occasion === 'eid' && p.template === 'eid-mubarak' && compose(p.occasion, p.tone, p.extra, p.v, p.ver) === compose('eid', 'funny', 'See you soon', 3), 'new share code round-trips (Eid)')
const old = btoa(JSON.stringify(['Mama', 'Ade', 0, 0, 1, '', 0])).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') // a code made before the curated library (7 items)
const po = parseCard(old); ok(po && po.ver === 1 && compose(po.occasion, po.tone, po.extra, po.v, po.ver).startsWith('Merry Christmas!\nYou make the world feel kinder'), 'a link made before the library still shows its original wording')
ok(OCC.includes('eid') && OCC.includes('easter') && TPL.includes('eid-mubarak') && TPL.includes('easter-pastel') && TPL.slice(0, 9).join() === 'elegant-christmas,christmas-celebration,minimal-christmas,elegant-newyear,celebration-newyear,valentine-love,halloween-night,ramadan-kareem,everyday-stars', 'occasion and template lists are append-only (old positions unchanged)')
console.log(fail ? `\n${fail} FAILED` : '\nALL PASSED'); process.exit(fail ? 1 : 0)
