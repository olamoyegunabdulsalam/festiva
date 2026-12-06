import React, { useEffect, useState } from 'react'; import { useParams, useSearchParams, Link } from 'react-router-dom'
import Card from '../components/Card.jsx'; import { vid } from '../lib/analytics.js'; import { dec } from '../lib/share.js'
export default function Greeting() {
  const { slug, code } = useParams(), [sp] = useSearchParams(), c = code || sp.get('c'), [g, setG] = useState(null), [st, setSt] = useState('loading')
  useEffect(() => {
    if (c) { const d = dec(c); setG(d); setSt(d ? 'ok' : 'missing'); return }
    fetch('/api/greetings?slug=' + encodeURIComponent(slug), { headers: { 'x-vid': vid() || '' } })
      .then(r => r.ok ? r.json() : Promise.reject()).then(d => { setG(d); setSt('ok') }).catch(() => setSt('missing')) }, [slug, c])
  if (st === 'loading') return <p aria-busy="true">Opening your greeting…</p>
  if (st === 'missing') return <p>This greeting couldn't be found or has expired. <Link className="underline" to="/create">Make one</Link></p>
  return (<div className="flex flex-col items-center gap-5"><h1 className="font-serif text-3xl sm:text-4xl text-center text-[var(--accent)]">A card for {g.recipient_name}</h1>
    <Card g={{ recipient: g.recipient_name, sender: g.sender_name, message: g.message }} template={g.template_id} />
    <p className="text-center max-w-md">Someone made your day. Now make someone else's.</p><Link className="btn btn-p" to="/create">Create one for someone you love</Link><Link className="underline opacity-80" to="/daily">or explore daily reflections</Link></div>)
}
