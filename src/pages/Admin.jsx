import React, { useCallback, useEffect, useState } from 'react'
const day = o => new Date(Date.now() - o * 864e5).toISOString().slice(0, 10)
const List = ({ title, rows, k = 'k' }) => <section className="card"><h2 className="font-serif text-lg mb-2">{title}</h2>
  {rows?.length ? <ul className="space-y-1 text-sm">{rows.map(r => <li key={r[k]} className="flex justify-between"><span>{r[k] || '—'}</span><b>{r.n}</b></li>)}</ul> : <p className="text-sm opacity-70">Not enough data yet.</p>}</section>
export default function Admin() {
  const [auth, setAuth] = useState(null), [pw, setPw] = useState(''), [err, setErr] = useState(''), [d, setD] = useState(null)
  const [from, setFrom] = useState(day(29)), [to, setTo] = useState(day(0)), [gran, setGran] = useState('day')
  const load = useCallback(async () => { const r = await fetch(`/api/admin/stats?from=${from}&to=${to}&gran=${gran}`)
    if (r.status === 401) return setAuth(false); if (!r.ok) return setErr('Stats unavailable'); setD(await r.json()); setAuth(true); setErr('') }, [from, to, gran])
  useEffect(() => { load() }, [load])
  const login = async e => { e.preventDefault(); const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }) })
    r.ok ? load() : setErr('Invalid credentials') }
  if (auth !== true) return (<form onSubmit={login} className="max-w-sm mx-auto mt-24 card space-y-3"><h1 className="font-serif text-2xl">Festiva Admin</h1>
    <label>Password<input type="password" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)} /></label>
    {err && <p role="alert" className="text-red-300">{err}</p>}<button className="btn btn-p w-full">Sign in</button></form>)
  const t = d?.totals || {}, max = Math.max(1, ...(d?.series || []).map(s => s.pageviews))
  const cards = [['Unique visitors', t.visitors], ['Page views', t.pageviews], ['Greetings created', t.created], ['Greeting link opens', t.opens], ['New visitors', t.new_visitors], ['Returning visitors', t.returning], ['Cards downloaded', t.downloaded], ['Links shared', t.shared]]
  return (<div className="max-w-5xl mx-auto p-4 space-y-5"><h1 className="font-serif text-3xl text-[var(--accent)]">Festiva Analytics</h1>
    <div className="flex flex-wrap gap-3 items-end"><label>From<input type="date" value={from} onChange={e => setFrom(e.target.value)} /></label>
      <label>To<input type="date" value={to} onChange={e => setTo(e.target.value)} /></label>
      <label>View<select value={gran} onChange={e => setGran(e.target.value)}><option value="day">Daily</option><option value="week">Weekly</option><option value="month">Monthly</option></select></label></div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{cards.map(([l, v]) => <div key={l} className="card"><div className="text-3xl font-serif">{v ?? 0}</div><div className="text-xs">{l}</div></div>)}</div>
    <section className="card"><h2 className="font-serif text-lg mb-3">Visitor activity (bars: page views · tooltip: unique visitors)</h2>
      {d?.series?.length ? <div className="flex items-end gap-1 h-40 overflow-x-auto" role="img" aria-label="Page views over time">{d.series.map(s => <div key={s.d} title={`${s.d}: ${s.pageviews} views, ${s.visitors} visitors`} className="flex-1 min-w-[8px] bg-[var(--accent)] rounded-t" style={{ height: `${s.pageviews / max * 100}%` }} />)}</div> : <p className="text-sm opacity-70">No activity in this range yet.</p>}</section>
    <div className="grid md:grid-cols-2 gap-3"><List title="Popular pages" rows={d?.pages} k="page" /><List title="Popular templates" rows={d?.templates} /><List title="Popular occasions" rows={d?.occasions} /><List title="Feature actions" rows={d?.feats} /></div>
    <section className="card"><h2 className="font-serif text-lg mb-2">Recent activity</h2>{d?.recent?.length ? <ul className="text-sm space-y-1">{d.recent.map((r, i) => <li key={i}>{new Date(r.created_at).toLocaleString()} — {r.event_name} {r.page}</li>)}</ul> : <p className="text-sm opacity-70">No events yet.</p>}</section></div>)
}
