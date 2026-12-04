import React, { useRef, useState } from 'react'
import { FaBookmark, FaRegBookmark, FaShareAlt, FaDownload } from 'react-icons/fa'
import { SCENE } from './Scene.jsx'; import { Icon } from './Icons.jsx'; import { seasonFor } from '../lib/season.js'
import { useImage, saveBlob } from '../lib/cardImage.js'
import { reflectionFor, prettyDate } from '../data/content.js'; import { isSaved, toggleSaved } from '../lib/storage.js'; import { track } from '../lib/analytics.js'
// [dark, mid, icon1, icon2, accent]
const P = { christmas: ['#0b3d2e', '#9b1426', 'tree', 'star', '#ffd86b'], newyear: ['#0a0a30', '#6a1fa0', 'firework', 'glass', '#ffd86b'], valentine: ['#4a0d2c', '#d92f6f', 'heart', 'rose', '#ffd1e2'], ramadan: ['#04201f', '#14806f', 'moon', 'lantern', '#f6cd62'], halloween: ['#1a0a2e', '#c2530a', 'pumpkin', 'ghost', '#ffb347'], after: ['#0a0c24', '#4338c8', 'star', 'gift', '#ffcf5c'] }
const F = { s: '"Instrument Serif",Georgia,serif', p: '"Playfair Display",Georgia,serif', a: 'Anton,Impact,sans-serif', g: '"Space Grotesk",system-ui,sans-serif', c: '"Dancing Script",cursive' }
const u = v => `${v / 4}cqw` // design on a 400px canvas, scales with the card
const hl = (t, w, st) => { const i = t.toLowerCase().indexOf(w.toLowerCase()); return i < 0 ? t : <>{t.slice(0, i)}<span style={st}>{t.slice(i, i + w.length)}</span>{t.slice(i + w.length)}</> }
const Scn = ({ k, h }) => <svg aria-hidden="true" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: h + '%' }}>{SCENE[k] || SCENE.after}</svg>
const abs = { position: 'absolute', inset: 0 }
const NAMES = ['Editorial', 'Poster', 'Arch', 'Spotlight', 'Split', 'Glass']
// Every design keeps text on a solid/dark or solid/cream surface: no busy backgrounds behind words.
const D = [
  { bg: p => `linear-gradient(160deg,${p.c1} 35%,${p.c2})`, el: p => <><Scn k={p.k} h={20} /><div style={{ position: 'absolute', right: u(14), top: u(-30), fontFamily: F.p, fontSize: u(260), color: p.ac, opacity: .12, lineHeight: 1 }}>”</div>
    <div style={{ ...abs, padding: `${u(26)} ${u(28)} 0`, color: '#fff8ec' }}><div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: F.g, fontSize: u(10), letterSpacing: '.2em', fontWeight: 700, color: p.ac }}><span>{p.d.toUpperCase()}</span></div>
      <div style={{ width: u(40), height: 2, background: p.ac, margin: `${u(12)} 0 ${u(16)}` }} /><blockquote style={{ fontFamily: F.s, fontSize: u(37 * p.m), lineHeight: 1.08, margin: 0 }}>{hl(p.it.q, p.it.c, { fontStyle: 'italic', color: p.ac })}</blockquote>
      <p style={{ fontFamily: F.g, fontSize: u(12), lineHeight: 1.4, opacity: .88, margin: `${u(14)} 0 0`, maxWidth: '82%' }}>{p.it.r}</p></div></> },
  { bg: p => p.c1, el: p => <><div style={{ position: 'absolute', right: u(-70), top: u(-70), width: u(230), height: u(230), borderRadius: '50%', background: p.c2 }} /><Icon n={p.i1} style={{ position: 'absolute', right: u(26), top: u(24), width: u(74), height: u(74), transform: 'rotate(10deg)' }} />
    <div style={{ ...abs, padding: `${u(26)} ${u(26)} ${u(40)}`, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', color: '#fff' }}><div style={{ fontFamily: F.g, fontSize: u(10), letterSpacing: '.22em', fontWeight: 700, color: p.ac, marginBottom: u(14) }}>{p.d.toUpperCase()}</div>
      <blockquote style={{ fontFamily: F.a, textTransform: 'uppercase', fontSize: u(37 * p.m), lineHeight: 1.08, letterSpacing: '.01em', margin: 0 }}>{hl(p.it.q, p.it.c, { background: p.ac, color: p.c1, padding: '0 .18em', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' })}</blockquote>
      <p style={{ fontFamily: F.g, fontSize: u(12), lineHeight: 1.4, margin: `${u(14)} 0 0`, opacity: .9 }}>{p.it.r}</p></div></> },
  { bg: () => '#fff3dc', el: p => <><div style={{ position: 'absolute', left: '50%', top: u(22), width: u(210), height: u(128), transform: 'translateX(-50%)', borderRadius: `${u(110)} ${u(110)} ${u(8)} ${u(8)}`, overflow: 'hidden', background: `linear-gradient(180deg,${p.c1},${p.c2})` }}><Scn k={p.k} h={50} /><Icon n={p.i1} style={{ position: 'absolute', left: '50%', top: '14%', transform: 'translateX(-50%)', width: u(50), height: u(50) }} /></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: u(156), padding: `0 ${u(32)}`, textAlign: 'center', color: p.c1 }}><div style={{ fontFamily: F.g, fontSize: u(9), letterSpacing: '.2em', fontWeight: 700, color: p.c2, margin: `0 0 ${u(2)}` }}>{p.d.toUpperCase()}</div><div style={{ fontFamily: F.c, fontSize: u(34), color: p.c2, lineHeight: 1.1 }}>{p.it.c}</div>
      <blockquote style={{ fontFamily: F.p, fontStyle: 'italic', fontWeight: 600, fontSize: u(20 * p.m), lineHeight: 1.27, margin: `${u(6)} 0 ${u(8)}` }}>{p.it.q}</blockquote><p style={{ fontFamily: F.g, fontSize: u(11), lineHeight: 1.35, opacity: .8, margin: 0 }}>{p.it.r}</p></div>
    </> },
  { bg: p => `radial-gradient(circle at 50% 36%,${p.c2},${p.c1} 74%)`, el: p => <><div style={{ ...abs, margin: `${u(12)} ${u(12)} ${u(34)}`, border: `1.5px solid ${p.ac}`, borderRadius: u(14), opacity: .9 }} /><div style={{ ...abs, margin: `${u(18)} ${u(18)} ${u(40)}`, border: `.5px solid ${p.ac}`, borderRadius: u(10), opacity: .6 }} />
    <div style={{ ...abs, padding: `${u(30)} ${u(40)} ${u(44)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: '#fff8ec' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: u(12), fontFamily: F.g, fontSize: u(10), letterSpacing: '.26em', fontWeight: 700, color: p.ac }}><Icon n={p.i2} style={{ width: u(24), height: u(24) }} />{p.it.c.toUpperCase()}<Icon n={p.i2} style={{ width: u(24), height: u(24) }} /></div>
      <div style={{ fontFamily: F.g, fontSize: u(9), letterSpacing: '.2em', color: p.ac, opacity: .75, marginTop: u(8) }}>{p.d.toUpperCase()}</div><blockquote style={{ fontFamily: F.p, fontStyle: 'italic', fontWeight: 600, fontSize: u(25 * p.m), lineHeight: 1.22, margin: `${u(16)} 0` }}>{hl(p.it.q, p.it.c, { color: p.ac })}</blockquote><p style={{ fontFamily: F.g, fontSize: u(11.5), lineHeight: 1.4, opacity: .85, margin: 0 }}>{p.it.r}</p></div></> },
  { bg: () => '#fff3dc', el: p => { const w = p.it.c.toUpperCase(); return <><div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '40%', overflow: 'hidden', background: p.c1 }}><div style={{ position: 'absolute', left: u(24), top: u(16), fontFamily: F.a, fontSize: u(w.length > 9 ? 40 : 62), lineHeight: 1, color: p.ac }}>{w}</div><Scn k={p.k} h={44} /></div>
    <div style={{ position: 'absolute', right: u(28), top: '40%', width: u(60), height: u(60), marginTop: u(-30), borderRadius: '50%', background: p.ac, display: 'grid', placeItems: 'center', boxShadow: '0 6px 16px #0003' }}><Icon n={p.i1} style={{ width: u(38), height: u(38) }} /></div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: '40%', bottom: 0, padding: `${u(34)} ${u(28)} 0`, color: p.c1 }}><div style={{ fontFamily: F.g, fontSize: u(9), letterSpacing: '.2em', fontWeight: 700, color: p.c2, margin: `0 0 ${u(6)}` }}>{p.d.toUpperCase()}</div><blockquote style={{ fontFamily: F.g, fontWeight: 700, fontSize: u(23 * p.m), lineHeight: 1.24, margin: 0 }}>{hl(p.it.q, p.it.c, { color: p.c2 })}</blockquote><p style={{ fontFamily: F.g, fontWeight: 500, fontSize: u(11), lineHeight: 1.4, opacity: .75, margin: `${u(10)} 0 0` }}>{p.it.r}</p></div></> } },
  { bg: p => `linear-gradient(135deg,${p.c2},${p.c1})`, el: p => <><Scn k={p.k} h={20} /><div style={{ position: 'absolute', left: u(24), right: u(24), top: u(24), bottom: u(64), borderRadius: u(22), background: 'rgba(8,8,22,.62)', border: '1px solid rgba(255,255,255,.2)', padding: u(22), color: '#fff', display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: u(10), fontFamily: F.g, fontSize: u(10), letterSpacing: '.2em', fontWeight: 700, color: p.ac }}><Icon n={p.i1} style={{ width: u(28), height: u(28) }} />{p.it.c.toUpperCase()}</div>
    <div style={{ fontFamily: F.g, fontSize: u(9), letterSpacing: '.2em', color: p.ac, opacity: .7, marginTop: u(6) }}>{p.d.toUpperCase()}</div><blockquote style={{ fontFamily: F.g, fontWeight: 700, fontSize: u(24 * p.m), lineHeight: 1.22, margin: `auto 0`, padding: `${u(10)} 0` }}>{hl(p.it.q, p.it.c, { color: p.ac })}</blockquote><p style={{ fontFamily: F.g, fontWeight: 500, fontSize: u(11), lineHeight: 1.4, opacity: .8, margin: 0 }}>{p.it.r}</p></div></> }]
export default function Reflection({ date }) {
  const ref = useRef(), [, bump] = useState(0), [msg, setMsg] = useState(''), [sty, setSty] = useState(null), it = reflectionFor(date), k = seasonFor(date.slice(5)).key, [c1, c2, i1, i2, ac] = P[k] || P.after, id = `reflection-${date}`
  const idx = sty ?? Math.floor(Date.parse(date) / 864e5) % D.length, p = { it, k, c1, c2, i1, i2, ac, d: prettyDate(date), m: it.q.length > 85 ? .87 : 1 }
  const done = (ev, m) => { setMsg(m); track(ev, '/daily', id) }
  const save = () => { if (toggleSaved({ id, kind: 'reflection', title: `Reflection · ${prettyDate(date)}`, text: `"${it.q}" — Festiva Original` })) track('reflection_saved', '/daily', id); bump(n => n + 1) }
  const [get] = useImage(ref, 'q' + idx, c1, [date, idx])
  const file = `festiva-${date}.png`, dl = async () => { try { saveBlob(await get(), file); done('reflection_downloaded', 'Image saved') } catch { setMsg('Download failed. Please try again.') } }
  // Share the finished card image only (same image as Download). No text, title or URL is attached,
  // so apps like WhatsApp receive just the picture with the quote inside it.
  const share = async () => {
    try {
      const blob = await get()
      const f = new File([blob], file, { type: 'image/png' })
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        await navigator.share({ files: [f] })
        done('reflection_shared', 'Shared')
      } else {
        saveBlob(blob, file)
        setMsg('This browser cannot share images directly, so the image was saved. Attach it from your gallery.')
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return // user closed the share sheet
      setMsg('Sharing failed. Please try again.')
    }
  }
  const on = isSaved(id)
  return (<article className="w-full max-w-full min-w-0">
    <div className="qwrap"><div ref={ref} style={{ containerType: 'inline-size', position: 'relative', overflow: 'hidden', aspectRatio: '1/1', borderRadius: 22, background: D[idx].bg(p), boxShadow: '0 22px 50px #0006' }}>{D[idx].el(p)}<div style={{ position: 'absolute', left: 0, right: 0, bottom: u(9), textAlign: 'center', pointerEvents: 'none' }}><span style={{ fontFamily: F.g, fontSize: u(9), letterSpacing: '.04em', color: '#fff', background: 'rgba(0,0,0,.4)', padding: `${u(3)} ${u(10)}`, borderRadius: 99 }}>Made with Festiva · {location.host}</span></div></div></div>
    <div className="chips" role="group" aria-label="Card style">{NAMES.map((n, i) => <button key={n} className="chip" aria-pressed={i === idx} onClick={() => setSty(i)}>{n}</button>)}</div>
    <div className="dock"><button className="btn btn-p" onClick={dl}><FaDownload /> Download image</button>
      <button className="dk" onClick={save} aria-pressed={on}>{on ? <FaBookmark /> : <FaRegBookmark />} {on ? 'Saved' : 'Save'}</button><button className="dk" onClick={share}><FaShareAlt /> Share</button></div>
    <p role="status" className="text-sm mt-2 min-h-5 text-center opacity-80">{msg}</p></article>)
}