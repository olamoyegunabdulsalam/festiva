import React, { useEffect, useState } from 'react'; import Mascot from './Mascot.jsx'; import { Icon } from './Icons.jsx'
import { nyYear } from '../lib/season.js'
const LBL = () => ({ christmas: ['Christmas is coming in', 'tree'], newyear: [`${nyYear()} arrives in`, 'firework'], valentine: ['Valentine’s Day in', 'heart'], ramadan: ['Eid is coming in', 'moon'], eid: ['Eid Mubarak, today', 'moon'], easter: ['Easter is coming in', 'egg'], halloween: ['Halloween in', 'pumpkin'] })
export default function Countdown({ season }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  if (!season.target) return null
  const [h, ic] = LBL()[season.key] || ['Countdown', 'star'], ms = new Date(season.target) - now
  if (ms <= 0) return <p className="card text-center font-serif text-3xl text-[var(--accent)]" style={{ animation: 'beat 1.2s infinite' }}><Icon n={ic} size={34} className="inline mr-2" />{season.done}</p>
  const s = Math.floor(ms / 1000), parts = [['Days', Math.floor(s / 86400), 365], ['Hours', Math.floor(s % 86400 / 3600), 24], ['Minutes', Math.floor(s % 3600 / 60), 60], ['Seconds', s % 60, 60]]
  return (<section aria-label={h} className="card flex flex-col md:flex-row items-center gap-6 !p-5 sm:!p-8"><Mascot k={season.key} /><div className="flex-1 w-full"><h2 className="font-serif text-2xl sm:text-4xl font-extrabold mb-4">{h}</h2>
    <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">{parts.map(([l, v, max], i) => { const R = 44, C = 2 * Math.PI * R
      return <div key={l} className="card !p-2 sm:!p-3 overflow-hidden" style={i === 3 ? { animation: 'beat 1s infinite' } : null}>
        <div className="relative mx-auto w-full max-w-[110px] aspect-square grid place-items-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90"><circle cx="50" cy="50" r={R} fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="5" />
            <circle cx="50" cy="50" r={R} fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - v / max)} style={{ transition: 'stroke-dashoffset .9s ease', filter: 'drop-shadow(0 0 5px var(--accent))' }} /></svg>
          <span key={v} className="digit font-serif text-2xl sm:text-4xl font-extrabold tabular-nums text-[var(--gold-text)]">{String(v).padStart(2, '0')}</span></div>
        <div className="text-[11px] sm:text-sm mt-1 opacity-80">{l}</div></div> })}</div></div></section>)
}
