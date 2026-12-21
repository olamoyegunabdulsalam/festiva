// Text helpers for spotting repeated messages. Pure functions, no dependencies, safe in the browser and in Vercel functions.
const STOP = new Set('a an the and or but if of to in on at by for with from as is are was were be been being it its this that these those you your yours we our they them their i me my he she his her him not no do does did can could will would should may might must have has had so than then too very just more most also into out up down over under about there here what when where who which how why all any each every some one two three own other another still even ever never always only rather really much many'.split(' '))
// Stock sentence frames the old generator relied on. They carry no meaning, so they are removed before comparing two messages:
// "Gratitude is X" and "Give gratitude freely: it is X" must be seen as the same message.
const FRAMES = [[/\bgive (\w+) freely\b/g, '$1'], [/\bremember this season that\b/g, ''], [/\bsometimes\b/g, ''], [/\ba little reminder( that)?\b/g, ''], [/\bthe best gift is\b/g, ''], [/\bit is\b/g, '']]
export const norm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[“”"]/g, '').replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim()
const stem = w => w.replace(/(ing|ed|es|ly|s)$/, '').replace(/e$/, '')
export const toks = s => { let t = norm(s); for (const [re, rep] of FRAMES) t = t.replace(re, rep); return new Set(t.split(' ').filter(w => w.length > 2 && !STOP.has(w)).map(w => w.length > 4 ? stem(w) : w)) }
// 0..1: average of Jaccard overlap and containment, so a reworded copy of a shorter message still scores high
export const sim = (A, B) => { if (!A.size || !B.size) return 0; let n = 0; for (const x of A) if (B.has(x)) n++; return (n / (A.size + B.size - n) + n / Math.min(A.size, B.size)) / 2 }
export const textSim = (a, b) => sim(toks(a), toks(b))
// Recurring images. Two messages built on the same image ("light", "table", "door"...) feel repetitive even if the words differ.
const MOTIF = { light: 'light lamp lantern candle candlelight glow star shine shining sun lit bright', meal: 'feast table meal dinner supper food cook cooking plate plates dish eat bread kitchen', gift: 'gift gifts present presents wrap wrapped wrapping unwrap unwrapped', door: 'door doors doorway threshold gate porch', path: 'path road walk step steps staircase journey route street', seed: 'seed plant planting bulb grow garden bloom spring', page: 'page pages chapter draft blank book', bridge: 'bridge plank', weight: 'heavy carry carrying bag burden load weigh', water: 'water river rain sip', voice: 'voice whisper quiet silence' }
const M = {}; for (const [m, ws] of Object.entries(MOTIF)) for (const w of ws.split(' ')) M[w] = m
export const motifs = s => new Set(norm(s).split(' ').map(w => M[w]).filter(Boolean))
// Opening patterns that made the old generator sound mechanical. Allowed, but never close together.
export const frameClass = q => { const n = norm(q); return /^give \w+ freely/.test(n) ? 'give-freely' : /^remember\b/.test(n) ? 'remember' : /^sometimes\b/.test(n) ? 'sometimes' : /^it('s| is)\b/.test(n) ? 'it-is' : /^a little reminder/.test(n) ? 'little-reminder' : /^the best gift is/.test(n) ? 'best-gift' : '' }
export const firstWords = (q, n = 1) => norm(q).split(' ').slice(0, n).join(' ')
export const shapeOf = q => `${q.includes('?') ? '?' : ''}${(q.match(/[.!?](\s|$)/g) || []).length}${q.includes(':') ? ':' : ''}${q.length < 45 ? 'S' : q.length < 70 ? 'M' : 'L'}`
// Cached analysis of one reflection (library entry or legacy record)
const cache = new WeakMap()
export const prep = e => { let p = cache.get(e); if (!p) cache.set(e, p = { qt: toks(e.q), rt: toks(e.r), m: motifs(e.q), qn: norm(e.q), f1: firstWords(e.q), f2: firstWords(e.q, 2), fc: frameClass(e.q), sh: shapeOf(e.q) }); return p }
