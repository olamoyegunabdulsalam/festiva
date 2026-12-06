import React, { useEffect, useRef, useState } from 'react'; import { FaDownload, FaLink, FaRandom } from 'react-icons/fa'
import Card from '../components/Card.jsx'; import { compose, templatesFor } from '../lib/greeting.js'; import { occasions } from '../lib/season.js'; import { track } from '../lib/analytics.js'
import { useImage, saveBlob } from '../lib/cardImage.js'; import { makeLink, copyText } from '../lib/share.js'
export default function Create({ season }) {
  const [f, setF] = useState({ recipient: '', sender: '', occasion: season.occasion, tone: 'heartfelt', extra: '', template: season.templates[0] })
  const [shown, setShown] = useState(false), [v, setV] = useState(0), [link, setLink] = useState(''), [msg, setMsg] = useState('')
  const g = shown ? { recipient: f.recipient.trim(), sender: f.sender.trim(), message: compose(f.occasion, f.tone, f.extra.trim(), v) } : null, ref = useRef() // live: updates as you change tone, occasion or message
  const body = () => ({ ...g, occasion: f.occasion, tone: f.tone, template: f.template, variant: v, extra: f.extra.trim() }), key = g ? JSON.stringify(body()) : ''
  const [get] = useImage(ref, 'card', null, [key]), set = k => e => setF({ ...f, [k]: e.target.value })
  const linkP = useRef(null), ensure = () => (linkP.current ||= makeLink(body()))
  useEffect(() => { setLink(''); linkP.current = null; if (!g) return; let dead = false; const t = setTimeout(async () => { const l = await ensure(); if (!dead) setLink(l) }, 800); return () => { dead = true; clearTimeout(t) } }, [key]) // link is prepared in the background so Copy link is instant
  const preview = e => { e.preventDefault(); setMsg(''); setShown(true) }
  const download = async () => { try { saveBlob(await get(), 'festiva-card.png'); track('greeting_downloaded', '/create', f.template); setMsg('Card saved') } catch { setMsg('Download failed. Please try again.') } }
  const copy = async () => { if (!link) { setMsg('Preparing your link…'); const l = await ensure(); setLink(l); return setMsg('Link ready. Tap Copy link again.') }
    const ok = await copyText(link); if (ok) track('greeting_link_shared', '/create', f.template); setMsg(ok ? 'Link copied. Paste it in any chat.' : 'Could not copy. Please try again.') }
  return (<div className="grid md:grid-cols-2 gap-6">
    <form onSubmit={preview} className="space-y-3">
      <h1 className="font-serif text-3xl text-[var(--accent)]">Create a Greeting</h1>
      <label className="block">Recipient's name<input required maxLength={40} value={f.recipient} onChange={set('recipient')} /></label>
      <label className="block">Your name<input required maxLength={40} value={f.sender} onChange={set('sender')} /></label>
      <label className="block">Occasion<select value={f.occasion} onChange={e => setF({ ...f, occasion: e.target.value, template: templatesFor(e.target.value)[0][0] })}>{occasions(season).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
      <label className="block">Tone<select value={f.tone} onChange={set('tone')}>{['heartfelt', 'friendly', 'romantic', 'funny', 'professional'].map(t => <option key={t} value={t}>{t[0].toUpperCase() + t.slice(1)}</option>)}</select></label>
      <label className="block">Template<select value={f.template} onChange={set('template')}>{templatesFor(f.occasion).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select></label>
      <label className="block">Personal message (optional)<textarea maxLength={250} rows={3} value={f.extra} onChange={set('extra')} /></label>
      <button className="btn btn-p w-full">Preview Card</button></form>
    <div className="space-y-4">{g ? <><Card ref={ref} g={g} template={f.template} />
      <div className="dock"><button className="btn btn-p" onClick={download}><FaDownload /> Download image</button><button className="dk" onClick={copy}><FaLink /> Copy link</button><button className="dk" aria-label="Shuffle wording" title="Shuffle wording" onClick={() => setV(v + 1)}><FaRandom /></button></div>
      <p role="status" className="text-sm text-center opacity-80 min-h-5">{msg}</p>
      {link && <div><p className="text-xs uppercase tracking-widest opacity-60 mb-2">How your link looks when shared</p>
        <div className="card !p-0 overflow-hidden max-w-sm"><img src={`/api/og?${new URLSearchParams({ type: 'g', r: g.recipient, s: g.sender, k: f.template })}`} onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = '/og.png' }} alt="" className="w-full" /><div className="p-3 text-sm"><p className="text-xs opacity-60">{location.host}</p><p className="font-semibold">{g.sender} sent a greeting card for {g.recipient}</p><p className="opacity-70">Tap to open your personalised greeting card.</p></div></div><p className="text-xs opacity-60 mt-2 break-all">{link}</p></div>}</>
      : <p className="card">Your card preview appears here.</p>}</div></div>)
}
