import React, { useState } from 'react'; import { FaCheckCircle } from 'react-icons/fa'
import { challengeFor, prettyDate } from '../data/content.js'; import { track } from '../lib/analytics.js'
const K = 'festiva_challenges'
const load = () => { try { return JSON.parse(localStorage.getItem(K)) || {} } catch { return {} } }
export function Challenge({ date }) {
  const [done, setDone] = useState(load), c = challengeFor(date)
  const complete = () => { if (done[date]) return; const n = { ...done, [date]: c.t }; try { localStorage.setItem(K, JSON.stringify(n)) } catch {} setDone(n); track('challenge_completed', '/daily', date) }
  return (<section className="card" aria-label="Today's festive challenge"><p className="text-xs tracking-widest text-[var(--accent)]">TODAY'S FESTIVE CHALLENGE · {c.c.toUpperCase()} · {prettyDate(date)}</p>
    <h3 className="font-serif text-2xl my-1">{c.t}</h3><p>{c.d}</p>
    <button className={`btn mt-3 ${done[date] ? '' : 'btn-p'}`} disabled={!!done[date]} onClick={complete}>{done[date] ? <><FaCheckCircle /> Completed. Well done!</> : 'I completed this'}</button></section>)
}
export const History = () => { const h = Object.entries(load()).sort().reverse()
  return h.length ? <section className="card"><h3 className="font-serif text-xl mb-2">Completed challenges</h3><ul className="text-sm space-y-1">{h.map(([d, t]) => <li key={d}>{prettyDate(d)} — {t}</li>)}</ul></section> : null }
