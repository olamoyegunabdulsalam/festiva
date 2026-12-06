import React from 'react'; import { Link, useParams, useSearchParams } from 'react-router-dom'; import Reflection from '../components/Reflection.jsx'; import { parseQuote } from '../lib/codec.js'
export default function Quote() {
  const { code } = useParams(), [sp] = useSearchParams(), q = code ? parseQuote(code) : { date: sp.get('d') || '', style: parseInt(sp.get('s'), 10) } // /r/fuf2 (short) or ?d=&s= (older links)
  if (!q || !/^\d{4}-\d{2}-\d{2}$/.test(q.date) || isNaN(Date.parse(q.date))) return <p>This link looks incomplete. <Link className="underline" to="/daily">Explore reflections</Link></p>
  return (<div className="flex flex-col items-center gap-5 text-center">
    <p className="text-xs uppercase tracking-[.25em] opacity-70">A thought shared with you</p>
    <div className="w-full max-w-[520px] min-w-0"><Reflection date={q.date} style0={q.style >= 0 && q.style < 6 ? q.style : null} bare /></div>
    <p className="max-w-md opacity-85">Fresh words for every day and every season, made to be passed on.</p>
    <Link className="btn btn-p" to="/daily">Explore more reflections</Link><Link className="underline opacity-80" to="/create">or create a card for someone you love</Link></div>)
}
