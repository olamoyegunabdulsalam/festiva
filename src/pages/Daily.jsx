import React, { useState } from 'react'
import Reflection from '../components/Reflection.jsx'; import { Challenge, History } from '../components/Challenge.jsx'; import { archiveDates, prettyDate } from '../data/content.js'; import { lagosNow } from '../lib/season.js'
export default function Daily() {
  const today = lagosNow().iso, all = archiveDates(today), [n, setN] = useState(4)
  return (<div className="space-y-8"><h1 className="font-serif text-3xl text-[var(--accent)]">Daily Reflection</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start"><div className="min-w-0"><Reflection date={today} /></div><div className="space-y-4 min-w-0"><Challenge date={today} /><History /></div></div>
    <section><h2 className="font-serif text-2xl mb-3">Archive</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">{all.slice(1, n).map(d => <div key={d} className="min-w-0"><h3 className="sr-only">{prettyDate(d)}</h3><Reflection date={d} /></div>)}</div>
      {!all.slice(1).length && <p className="card">Previous reflections will appear here as the days pass.</p>}
      {n < all.length && <button className="btn mt-4" onClick={() => setN(n + 4)}>Load more</button>}</section></div>)
}
