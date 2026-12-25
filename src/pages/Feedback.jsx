import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { track } from '../lib/analytics.js'
const FEATURES = [['wishes', 'Wishes'], ['greeting-cards', 'Greeting Cards'], ['daily-reflections', 'Daily Reflections'], ['other', 'Other']]
const lbl = 'block font-medium mb-1'
// Feedback is saved in Neon first; the API also sends an email notification through Formspree.
export default function Feedback() {
  const opened = useRef(Date.now()), [f, setF] = useState({ rating: 0, feature: '', liked: '', improve: '', email: '', website: '' })
  const [state, setState] = useState('idle'), [err, setErr] = useState('')
  const set = k => e => setF({ ...f, [k]: e.target.value })
  async function submit(e) {
    e.preventDefault(); setErr('')
    if (!f.rating) return setErr('Please choose a rating from 1 to 5 stars.')
    if (!f.feature) return setErr('Please choose which feature you used.')
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) return setErr('That email address does not look right. You can also leave it empty.')
    setState('sending')
    try {
      const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, t: Date.now() - opened.current }) })
      const d = await r.json().catch(() => ({}))
      if (r.ok && d.ok) { track('feedback_submitted', '/feedback', f.feature); return setState('done') }
      setErr(d.error || 'We could not send your feedback. Please try again in a moment.'); setState('idle')
    } catch { setErr('We could not reach the server. Please check your connection and try again.'); setState('idle') }
  }
  if (state === 'done') return (<div className="max-w-xl mx-auto space-y-4"><h1 className="font-serif text-3xl text-[var(--accent)]">Thank you</h1>
    <p role="status" className="card note-ok">Your feedback was received. It helps make Festiva better.</p>
    <div className="flex flex-wrap gap-3"><Link className="btn btn-p" to="/create">Create a Greeting</Link><Link className="btn" to="/">Back to home</Link></div></div>)
  return (<div className="max-w-xl mx-auto space-y-5 min-w-0"><header className="space-y-2"><h1 className="font-serif text-3xl sm:text-4xl text-[var(--accent)]">Feedback</h1>
    <p className="opacity-90">Tell us how Festiva is working for you. It takes about a minute and you do not need an account.</p></header>
    <form onSubmit={submit} noValidate className="card space-y-5" aria-describedby={err ? 'fb-err' : undefined}>
      <fieldset><legend className={lbl}>How would you rate Festiva?</legend>
        <div className="stars" role="radiogroup" aria-label="Rating from 1 to 5 stars">{[1, 2, 3, 4, 5].map(n => <button key={n} type="button" role="radio" aria-checked={f.rating === n} aria-label={`${n} star${n > 1 ? 's' : ''}`} className={`star${f.rating >= n ? ' lit' : ''}`} onClick={() => setF({ ...f, rating: n })}>{f.rating >= n ? '★' : '☆'}</button>)}</div></fieldset>
      <fieldset><legend className={lbl}>Which feature did you use?</legend>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Feature used">{FEATURES.map(([v, l]) => <button key={v} type="button" role="radio" aria-checked={f.feature === v} aria-pressed={f.feature === v} className="chip" onClick={() => setF({ ...f, feature: v })}>{l}</button>)}</div></fieldset>
      <label className="block"><span className={lbl}>What did you like?</span><textarea rows={3} maxLength={1000} value={f.liked} onChange={set('liked')} /></label>
      <label className="block"><span className={lbl}>What could be improved?</span><textarea rows={3} maxLength={1000} value={f.improve} onChange={set('improve')} /></label>
      <label className="block"><span className={lbl}>Email (optional)</span><input type="email" inputMode="email" autoComplete="email" maxLength={120} value={f.email} onChange={set('email')} placeholder="Only if you would like a reply" /></label>
      <div className="hp" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></label></div>
      {err && <p id="fb-err" role="alert" className="card note-err !p-3 text-sm">{err}</p>}
      <button className="btn btn-p w-full" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send feedback'}</button>
      <p className="text-xs opacity-70">If you add your email, we only use it to reply to you. See our <Link className="underline" to="/privacy">Privacy Policy</Link>.</p>
    </form></div>)
}
