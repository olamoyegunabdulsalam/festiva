// Draws the 1200x630 picture shown when a Festiva link is pasted into WhatsApp, LinkedIn, Instagram, etc.
import satori from 'satori'; import { Resvg, initWasm } from '@resvg/resvg-wasm'; import { readFileSync } from 'node:fs'; import { join } from 'node:path'
import { seasonForIso } from '../src/lib/season.js'; import { reflectionFor, prettyDate } from '../src/data/content.js'
const R = p => readFileSync(join(process.cwd(), p)); let ready, fonts
const setup = () => (ready ||= (async () => { await initWasm(R('node_modules/@resvg/resvg-wasm/index_bg.wasm'))
  fonts = [{ name: 'Serif', data: R('api/_fonts/instrument-serif-latin-400-normal.woff'), weight: 400, style: 'normal' }, { name: 'Serif', data: R('api/_fonts/instrument-serif-latin-400-italic.woff'), weight: 400, style: 'italic' }, { name: 'Sans', data: R('api/_fonts/space-grotesk-latin-700-normal.woff'), weight: 700, style: 'normal' }] })())
const h = (style, ...c) => ({ type: 'div', props: { style: { display: 'flex', boxSizing: 'border-box', ...style }, children: c.length < 2 ? c[0] : c } })
const PAL = { christmas: ['#0b3d2e', '#9b1426', '#ffd86b'], newyear: ['#0a0a30', '#6a1fa0', '#ffd86b'], valentine: ['#4a0d2c', '#d92f6f', '#ffd1e2'], ramadan: ['#04201f', '#14806f', '#f6cd62'], halloween: ['#1a0a2e', '#c2530a', '#ffb347'], eid: ['#033d33', '#0f8a6b', '#f6cd62'], easter: ['#7f6cc9', '#cfc2f4', '#f2d96b'], after: ['#0a0c24', '#4338c8', '#ffcf5c'] }
const TPLC = { 'elegant-christmas': ['#6e0d1c', '#c1121f', '#f6cd62', 'Merry Christmas'], 'christmas-celebration': ['#08392b', '#14805b', '#f6cd62', 'Merry Christmas'], 'minimal-christmas': ['#7a5c3a', '#b8893a', '#fff3dc', 'Merry Christmas'], 'elegant-newyear': ['#070720', '#2a0f4a', '#ffcf5c', 'Happy New Year'], 'celebration-newyear': ['#3a0f5e', '#e0307a', '#ffe08a', 'Happy New Year'], 'valentine-love': ['#4a0d2c', '#ff4d8d', '#ffd1e2', 'Be Mine'], 'halloween-night': ['#1a0a2e', '#ff7a18', '#ffb347', 'Happy Halloween'], 'ramadan-kareem': ['#04201f', '#14806f', '#f6cd62', 'Ramadan Kareem'], 'everyday-stars': ['#0a0c24', '#4b3cff', '#ffcf5c', 'Thinking of You'], 'eid-mubarak': ['#033d33', '#0f8a6b', '#f6cd62', 'Eid Mubarak'], 'eid-gold': ['#4d1018', '#8a2230', '#e3bd6a', 'Eid Mubarak'], 'easter-spring': ['#7f6cc9', '#cfc2f4', '#f2d96b', 'Happy Easter'], 'easter-pastel': ['#2b8a76', '#8fd9bf', '#f6d365', 'Happy Easter'] }
const foot = c => h({ position: 'absolute', left: 80, bottom: 44, width: 1040, justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Sans', fontSize: 24, color: c }, h({ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 40 }, 'Festiva'), 'Celebrate Every Moment')
function quote(d) {
  const it = reflectionFor(d), [c1, c2, ac] = PAL[seasonForIso(d).key] || PAL.after, fs = it.q.length > 90 ? 56 : 66
  return h({ width: '100%', height: '100%', position: 'relative', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 80px 140px', background: `linear-gradient(135deg,${c1} 35%,${c2})`, color: '#fff8ec', fontFamily: 'Serif' },
    h({ fontFamily: 'Sans', fontSize: 26, letterSpacing: 5, color: ac }, `${it.c.toUpperCase()}  ·  ${prettyDate(d).toUpperCase()}`),
    h({ flexDirection: 'column', width: 1040 }, h({ fontSize: 150, color: ac, height: 90, lineHeight: 1 }, '“'), h({ fontSize: fs, lineHeight: 1.15, width: 1040 }, it.q)), foot(ac))
}
function card(r, s, k) {
  const [a, b, g, head] = TPLC[k] || TPLC['elegant-christmas'], fs = r.length > 14 ? 72 : r.length > 8 ? 96 : 112
  return h({ width: '100%', height: '100%', position: 'relative', background: `radial-gradient(circle at 20% 0%,${b},${a} 75%)`, fontFamily: 'Serif', color: '#fff8ec' },
    h({ position: 'absolute', top: 24, left: 24, right: 24, bottom: 24, border: `4px solid ${g}`, borderRadius: 28 }),
    h({ width: '100%', height: '100%', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '50px 100px' },
      h({ fontStyle: 'italic', fontSize: 80, color: g }, head), h({ fontFamily: 'Sans', fontSize: 26, letterSpacing: 8, marginTop: 18, opacity: .85 }, 'A CARD FOR'),
      h({ fontSize: fs, lineHeight: 1.05, marginTop: 4 }, r), h({ fontStyle: 'italic', fontSize: 46, color: g, marginTop: 4 }, `from ${s}`),
      h({ fontFamily: 'Sans', fontSize: 24, marginTop: 28, padding: '12px 34px', borderRadius: 99, background: g, color: a }, 'Tap to open your card')))
}
export default async function handler(req, res) {
  try { await setup(); const { type, d, r, s, k } = req.query
    const el = type === 'g' ? card(String(r || 'you').slice(0, 40), String(s || 'a friend').slice(0, 40), String(k || '')) : /^\d{4}-\d{2}-\d{2}$/.test(d || '') ? quote(d) : null
    if (!el) throw new Error('bad request')
    const svg = await satori(el, { width: 1200, height: 630, fonts }), png = new Resvg(svg).render().asPng()
    res.setHeader('Content-Type', 'image/png'); res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=31536000, immutable'); res.status(200).send(Buffer.from(png))
  } catch { res.statusCode = 302; res.setHeader('Location', '/og.png'); res.end() }
}
