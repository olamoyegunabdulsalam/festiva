import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaCopy, FaShareAlt, FaCheck } from 'react-icons/fa'
import { FESTIVALS, festival } from '../seo/data.js'
import { copyText } from '../lib/share.js'
import { track } from '../lib/analytics.js'
const kicker = 'text-xs tracking-[.2em] uppercase opacity-70'
// Links to every celebration's Wishes page. Used on the home page, the hub page and inside each page (internal links help search engines find every page).
export const FestivalLinks = ({ except, label = 'Explore more celebrations' }) => (
  <nav aria-label={label} className="min-w-0"><h2 className="font-serif text-2xl mb-3">{label}</h2>
    <ul className="flex flex-wrap gap-2 list-none p-0 m-0">{FESTIVALS.filter(f => f.slug !== except).map(f => <li key={f.slug}><Link className="chip" to={'/' + f.slug}>{f.name}</Link></li>)}</ul></nav>)
// One ready-made wish: read it, copy it, share it (device share sheet when available, otherwise WhatsApp)
function Wish({ text, page, cat }) {
  const [done, setDone] = useState(false)
  const copy = async () => { if (await copyText(text)) { setDone(true); track('wish_copied', page, cat); setTimeout(() => setDone(false), 1800) } }
  const share = () => { track('wish_shared', page, cat); if (navigator.share) navigator.share({ text }).catch(() => {}); else window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener') }
  return (<li className="card flex flex-col gap-3 min-w-0"><p className="m-0 break-words leading-relaxed">{text}</p>
    <div className="flex gap-2"><button type="button" className="btn !min-h-10 !px-4 text-sm" onClick={copy} aria-live="polite">{done ? <><FaCheck aria-hidden="true" /> Copied</> : <><FaCopy aria-hidden="true" /> Copy</>}</button>
      <button type="button" className="btn !min-h-10 !px-4 text-sm" onClick={share}><FaShareAlt aria-hidden="true" /> Share</button></div></li>)
}
export default function Festival({ slug }) {
  const f = festival(slug), [cat, setCat] = useState('all'); if (!f) return null
  const cta = f.occasion ? `/create?occasion=${f.occasion}` : `/create?occasion=${slug === 'eid' ? 'eid' : slug === 'easter' ? 'easter' : ''}`, page = '/' + slug
  const shown = f.wishes.filter(c => cat === 'all' || c.id === cat)
  return (<article className="space-y-10 max-w-3xl mx-auto min-w-0">
    <header className="space-y-4"><p className={kicker}>Festiva · {f.name} wishes</p>
      <h1 className="font-serif font-extrabold text-3xl sm:text-5xl text-[var(--accent)] break-words leading-tight">{f.h1}</h1>
      {f.intro.map((t, i) => <p key={i} className="opacity-90 leading-relaxed">{t}</p>)}
      <div className="flex flex-wrap gap-3 pt-1"><Link className="btn btn-p" to={cta}>Create a {f.name} greeting</Link><Link className="btn" to="/daily">Read today’s reflection</Link></div></header>
    <section aria-labelledby="wishes"><h2 id="wishes" className="font-serif text-2xl mb-1">{f.name} wishes you can send</h2>
      <div className="chips" role="group" aria-label="Wish categories"><button type="button" className="chip" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>All</button>{f.wishes.map(c => <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</button>)}</div>
      <div className="space-y-8 mt-3">{shown.map(c => <div key={c.id}><h3 className="font-serif text-xl mb-3">{c.label}</h3><ul className="grid grid-cols-1 gap-3 list-none p-0 m-0">{c.items.map(w => <Wish key={w} text={w} page={page} cat={c.id} />)}</ul></div>)}</div></section>
    <section aria-labelledby="ideas"><h2 id="ideas" className="font-serif text-2xl mb-3">What to write in a {f.name} card</h2>
      <ul className="space-y-2 list-disc pl-5 opacity-90">{f.ideas.map(i => <li key={i}>{i}</li>)}</ul></section>
    <section aria-labelledby="faq"><h2 id="faq" className="font-serif text-2xl mb-3">Frequently asked questions</h2>
      <div className="space-y-4">{f.faqs.map(([q, a]) => <div key={q}><h3 className="font-semibold">{q}</h3><p className="opacity-90 mt-1">{a}</p></div>)}</div></section>
    <FestivalLinks except={f.slug} />
  </article>)
}
export function Festivals() {
  return (<div className="space-y-8 max-w-3xl mx-auto min-w-0"><header className="space-y-3"><p className={kicker}>Festiva · Wishes</p>
    <h1 className="font-serif font-extrabold text-3xl sm:text-5xl text-[var(--accent)] break-words leading-tight">Greeting cards and wishes for every celebration</h1>
    <p className="opacity-90 leading-relaxed">Browse ready-made wishes to read, copy and share, organised for family, friends, partners and colleagues. Want a personalised card instead? <Link className="underline" to="/create">Create a Greeting</Link>.</p></header>
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0">{FESTIVALS.map(f => <li key={f.slug} className="min-w-0"><Link to={'/' + f.slug} className="card block h-full no-underline text-inherit"><h2 className="font-serif text-xl text-[var(--accent)]">{f.name}</h2><p className="text-sm opacity-85 mt-1">{f.description}</p><p className="text-xs opacity-60 mt-2">{f.wishes.reduce((a, c) => a + c.items.length, 0)} wishes · {f.wishes.length} categories</p></Link></li>)}</ul></div>)
}
