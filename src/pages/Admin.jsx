import React, { useCallback, useEffect, useState } from 'react'

const lagosDay = (offset = 0) => {
  const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Lagos' }))
  d.setDate(d.getDate() - offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const List = ({ title, rows, empty = 'No data for this period.' }) => <section className="card min-w-0">
  <h2 className="font-serif text-lg mb-3">{title}</h2>
  {rows?.length ? <ul className="space-y-2 text-sm">{rows.map((r, i) => <li key={`${r.k}-${i}`} className="flex justify-between gap-3"><span className="break-all">{r.k || 'Unknown'}</span><b className="tabular-nums">{r.n}</b></li>)}</ul> : <p className="text-sm opacity-70">{empty}</p>}
</section>
const Metric = ({ label, value, note }) => <section className="card"><div className="text-3xl font-serif tabular-nums">{value ?? 0}</div><div className="text-sm font-medium">{label}</div>{note && <div className="text-xs opacity-65 mt-1">{note}</div>}</section>
const stamp = value => new Date(value).toLocaleString('en-NG', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Lagos' })
const featureName = value => ({ 'greeting-cards': 'Greeting cards', 'daily-reflections': 'Daily reflections', wishes: 'Wishes', other: 'Other' }[value] || value)

export default function Admin() {
  const [auth, setAuth] = useState(null), [pw, setPw] = useState(''), [err, setErr] = useState(''), [d, setD] = useState(null)
  const [from, setFrom] = useState(lagosDay()), [to, setTo] = useState(lagosDay()), [gran, setGran] = useState('day'), [loading, setLoading] = useState(false), [updated, setUpdated] = useState(null)
  const load = useCallback(async () => {
    setLoading(true)
    try {
      const r = await fetch(`/api/admin/stats?from=${from}&to=${to}&gran=${gran}`, { cache: 'no-store' })
      if (r.status === 401) { setAuth(false); return }
      if (!r.ok) throw new Error('Stats unavailable')
      setD(await r.json()); setAuth(true); setErr(''); setUpdated(new Date())
    } catch { setErr('Could not load analytics. Please refresh and try again.') }
    finally { setLoading(false) }
  }, [from, to, gran])
  useEffect(() => { load() }, [load])
  useEffect(() => { if (auth !== true) return; const timer = setInterval(load, 60000); return () => clearInterval(timer) }, [auth, load])
  const login = async e => {
    e.preventDefault(); setErr('')
    try {
      const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }) })
      if (!r.ok) return setErr('Invalid credentials')
      await load()
    } catch { setErr('Could not sign in. Please try again.') }
  }
  if (auth !== true) return (<form onSubmit={login} className="max-w-sm mx-auto mt-24 card space-y-3"><h1 className="font-serif text-2xl">Festiva Admin</h1>
    <label>Password<input type="password" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)} /></label>
    {err && <p role="alert" className="text-red-300">{err}</p>}<button className="btn btn-p w-full">Sign in</button></form>)

  const t = d?.totals || {}, f = d?.feedback || {}, max = Math.max(1, ...(d?.series || []).map(s => s.pageviews))
  const range = (n) => { setFrom(lagosDay(n - 1)); setTo(lagosDay()) }
  return (<div className="max-w-6xl mx-auto p-4 space-y-5">
    <header className="flex flex-wrap items-start justify-between gap-3"><div><h1 className="font-serif text-3xl text-[var(--accent)]">Festiva Overview</h1><p className="text-sm opacity-70">Traffic, greeting activity and visitor feedback · Lagos time</p></div>
      <button className="btn" onClick={load} disabled={loading}>{loading ? 'Refreshing…' : 'Refresh now'}</button></header>
    <div className="flex flex-wrap items-end gap-3 card"><label className="text-sm">From<input type="date" value={from} onChange={e => setFrom(e.target.value)} /></label>
      <label className="text-sm">To<input type="date" value={to} onChange={e => setTo(e.target.value)} /></label>
      <label className="text-sm">Chart<select value={gran} onChange={e => setGran(e.target.value)}><option value="day">Daily</option><option value="week">Weekly</option><option value="month">Monthly</option></select></label>
      <div className="flex flex-wrap gap-2"><button type="button" className="btn" onClick={() => range(1)}>Today</button><button type="button" className="btn" onClick={() => range(7)}>7 days</button><button type="button" className="btn" onClick={() => range(30)}>30 days</button></div>
      {updated && <p className="text-xs opacity-60">Updated {stamp(updated)}</p>}</div>
    {err && <p role="alert" className="card note-err">{err}</p>}
    <section><h2 className="font-serif text-xl mb-3">Traffic</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <Metric label="Unique visitors" value={t.visitors} note={`${t.new_visitors || 0} first-time · ${t.returning || 0} returning`} />
      <Metric label="Page views" value={t.pageviews} />
      <Metric label="Greeting creator visits" value={t.greeting_starts} />
      <Metric label="Pages per visitor" value={t.visitors ? (t.pageviews / t.visitors).toFixed(1) : '0.0'} />
    </div></section>
    <section><h2 className="font-serif text-xl mb-3">Greeting creator</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <Metric label="Previews" value={t.previews} /><Metric label="Cards created" value={t.created} /><Metric label="Downloads" value={t.downloaded} /><Metric label="Links shared" value={t.shared} />
    </div></section>
    <section className="card"><h2 className="font-serif text-lg mb-3">Visitor activity</h2>
      {d?.series?.length ? <div className="flex items-end gap-1 h-40 overflow-x-auto" role="img" aria-label="Page views over time">{d.series.map(s => <div key={String(s.d)} title={`${s.d}: ${s.pageviews} page views · ${s.visitors} visitors`} className="flex-1 min-w-[10px] bg-[var(--accent)] rounded-t" style={{ height: `${s.pageviews / max * 100}%` }} />)}</div> : <p className="text-sm opacity-70">No traffic recorded in this period yet.</p>}
    </section>
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3"><List title="Most visited pages" rows={d?.pages} /><List title="Where visitors came from" rows={d?.sources} /><List title="Most used templates" rows={d?.templates} /><List title="Popular occasions" rows={d?.occasions} /><List title="Feature activity" rows={d?.actions?.map(x => ({ ...x, k: x.k.replaceAll('_', ' ') }))} /><List title="Feedback by feature" rows={d?.feedbackByFeature?.map(x => ({ ...x, k: featureName(x.k) }))} /></div>
    <section className="space-y-3"><div><h2 className="font-serif text-xl">Visitor feedback</h2><p className="text-sm opacity-70">Feedback is saved in Neon and emailed through Formspree.</p></div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3"><Metric label="Submissions" value={f.total} /><Metric label="Average rating" value={`${Number(f.average_rating || 0).toFixed(1)} / 5`} /><Metric label="4–5 star ratings" value={f.positive} /></div>
      {d?.recentFeedback?.length ? <div className="space-y-3">{d.recentFeedback.map(item => <article key={item.id} className="card space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2"><div className="font-semibold">{'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)} · {featureName(item.feature)}</div><time className="text-xs opacity-60">{stamp(item.created_at)}</time></div>
        {item.liked && <p><span className="font-medium">Liked:</span> {item.liked}</p>}{item.improve && <p><span className="font-medium">Could improve:</span> {item.improve}</p>}
        {item.email && <p className="text-sm"><span className="font-medium">Email:</span> <a className="underline" href={`mailto:${item.email}`}>{item.email}</a></p>}
      </article>)}</div> : <p className="card text-sm opacity-70">No feedback submissions in this period yet.</p>}
    </section>
    <section className="card"><h2 className="font-serif text-lg mb-3">Recent activity</h2>{d?.recent?.length ? <ul className="text-sm space-y-2">{d.recent.map((r, i) => <li key={i} className="flex flex-wrap justify-between gap-2"><span>{r.event_name.replaceAll('_', ' ')} · {r.page}</span><time className="opacity-60">{stamp(r.created_at)}</time></li>)}</ul> : <p className="text-sm opacity-70">No events recorded in this period yet.</p>}</section>
    <p className="text-xs opacity-60">This dashboard refreshes automatically every minute while open. Analytics respect the visitor’s opt-out choice and browser Do Not Track setting.</p>
  </div>)
}
