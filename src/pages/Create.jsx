import React, { useEffect, useRef, useState } from 'react'; import { FaDownload, FaLink, FaRandom } from 'react-icons/fa'
import Card from '../components/Card.jsx'; import { compose, templatesFor, nextVariant } from '../lib/greeting.js'; import { occasions, ALL_OCCASIONS, SEASONS, EID, EASTER } from '../lib/season.js'; import { track } from '../lib/analytics.js'
import { useImage, saveBlob } from '../lib/cardImage.js'; import { makeLink, copyText } from '../lib/share.js'; import { SUPPORT_URL } from '../config.js'
export default function Create({ season }) {
  const all = [...SEASONS, EID, EASTER], asked = all.find(x => x.occasion === new URLSearchParams(location.search).get('occasion')) // wishes pages link here with ?occasion=
  const first = asked || season, mine = first.key === season.key ? occasions(season) : [[first.occasion, first.occ]], taken = new Set(mine.map(o => o[0]))
  const rest = ALL_OCCASIONS.filter(([v]) => !taken.has(v)) // this season first, then the other celebrations
  const [f, setF] = useState({ recipient: '', sender: '', occasion: first.occasion, tone: 'heartfelt', extra: '', template: first.templates[0] })
  const [shown, setShown] = useState(false), [v, setV] = useState(0), [done, setDone] = useState(false), [link, setLink] = useState(''), [msg, setMsg] = useState('')
  const g = shown ? { recipient: f.recipient.trim(), sender: f.sender.trim(), message: compose(f.occasion, f.tone, f.extra.trim(), v) } : null, ref = useRef() // live: updates as you change tone, occasion or message
  const body = () => ({ ...g, occasion: f.occasion, tone: f.tone, template: f.template, variant: v, ver: 2, extra: f.extra.trim() }), key = g ? JSON.stringify(body()) : ''
  const [get] = useImage(ref, 'card', null, [key]), set = k => e => setF({ ...f, [k]: e.target.value })
  const linkP = useRef(null), ensure = () => (linkP.current ||= makeLink(body()))
  useEffect(() => { setLink(''); linkP.current = null; if (!g) return; let dead = false; const t = setTimeout(async () => { const l = await ensure(); if (!dead) setLink(l) }, 800); return () => { dead = true; clearTimeout(t) } }, [key]) // link is prepared in the background so Copy link is instant
  const preview = e => { e.preventDefault(); setMsg(''); if (!shown) setV(nextVariant(f.occasion, f.tone)); setShown(true); if (matchMedia('(max-width:767px)').matches) setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80) }
  const pickOcc = e => { const o = e.target.value, t = templatesFor(o)[0]; if (!t) return; setF({ ...f, occasion: o, template: t[0] }); setV(nextVariant(o, f.tone)) }, pickTone = e => { setF({ ...f, tone: e.target.value }); setV(nextVariant(f.occasion, e.target.value)) }
  const download = async () => { try { saveBlob(await get(), 'festiva-card.png'); track('greeting_downloaded', '/create', f.template); setMsg('Card saved'); setDone(true) } catch { setMsg('Download failed. Please try again.') } }
  const copy = async () => { if (!link) { setMsg('Preparing your link…'); const l = await ensure(); setLink(l); return setMsg('Link ready. Tap Copy link again.') }
    const ok = await copyText(link); if (ok) track('greeting_link_shared', '/create', f.template); setMsg(ok ? 'Link copied. Paste it in any chat.' : 'Could not copy. Please try again.'); if (ok) setDone(true) }
  return (<div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
    <form onSubmit={preview} className="card space-y-4 min-w-0">
      <h1 className="font-serif text-3xl text-[var(--accent)]">Create a Greeting</h1>
      <label className="block"><span className="block font-medium mb-1">Recipient’s name</span><input required maxLength={40} value={f.recipient} onChange={set('recipient')} /></label>
      <label className="block"><span className="block font-medium mb-1">Your name</span><input required maxLength={40} value={f.sender} onChange={set('sender')} /></label>
      <label className="block"><span className="block font-medium mb-1">Occasion</span><select value={f.occasion} onChange={pickOcc}><optgroup label={first.key === season.key ? 'This season' : 'Selected'}>{mine.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</optgroup><optgroup label="Other celebrations">{rest.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</optgroup></select></label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><label className="block"><span className="block font-medium mb-1">Tone</span><select value={f.tone} onChange={pickTone}>{['heartfelt', 'friendly', 'romantic', 'funny', 'professional'].map(t => <option key={t} value={t}>{t[0].toUpperCase() + t.slice(1)}</option>)}</select></label>
      <label className="block"><span className="block font-medium mb-1">Template</span><select value={f.template} onChange={set('template')}>{templatesFor(f.occasion).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select></label></div>
      <label className="block"><span className="block font-medium mb-1">Personal message (optional)</span><textarea maxLength={250} rows={3} value={f.extra} onChange={set('extra')} /></label>
      <button className="btn btn-p w-full">Preview Card</button></form>
    <div className="space-y-4 min-w-0 md:sticky md:top-24">{g ? <><Card ref={ref} g={g} template={f.template} />
      <div className="dock"><button className="btn btn-p" onClick={download}><FaDownload /> Download image</button><button className="dk" onClick={copy}><FaLink /> Copy link</button><button className="dk" aria-label="Show another message" title="Show another message" onClick={() => setV(nextVariant(f.occasion, f.tone, v))}><FaRandom /> Another message</button></div>
      <p role="status" className="text-sm text-center opacity-80 min-h-5">{msg}</p>
      {done && SUPPORT_URL && <p className="text-sm text-center opacity-80">Enjoying Festiva? <a className="underline" href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">Buy Me a Coffee</a>, completely optional.</p>}
      {link && <div><p className="text-xs uppercase tracking-widest opacity-60 mb-2">How your link looks when shared</p>
        <div className="card !p-0 overflow-hidden max-w-sm"><img src={`/api/og?${new URLSearchParams({ type: 'g', r: g.recipient, s: g.sender, k: f.template })}`} onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = '/og.png' }} alt="" className="w-full" /><div className="p-3 text-sm"><p className="text-xs opacity-60">{location.host}</p><p className="font-semibold">{g.sender} sent a greeting card for {g.recipient}</p><p className="opacity-70">Tap to open your personalised greeting card.</p></div></div><p className="text-xs opacity-60 mt-2 break-all">{link}</p></div>}</>
      : <p className="card">Your card preview appears here.</p>}</div></div>)
}
