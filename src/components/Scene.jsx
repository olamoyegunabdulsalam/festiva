import React from 'react'
import { Icon } from './Icons.jsx'
const r = i => { const x = Math.sin(i * 97.1) * 1e4; return x - Math.floor(x) }
const Pine = ({ x, s }) => <g transform={`translate(${x} 262) scale(${s})`}><path d="M0 -90l24 44h-13l22 38h-16l26 46H-43l26-46h-16l22-38h-13z" fill="#0b3a2b" /><circle cx="0" cy="-92" r="4" fill="#f6cd62" /></g>
const Bare = ({ x, s }) => <g transform={`translate(${x} 262) scale(${s})`} stroke="#07030c" strokeWidth="7" fill="none" strokeLinecap="round"><path d="M0 40V-70M0 -10L-34 -56M0 -34L32 -84M0 -62L-16 -112M-34 -56l-14 -14" /></g>
export const SCENE = {
  christmas: <><path d="M0 246Q200 196 420 236T820 222T1200 240V300H0Z" fill="#e8f3ff" opacity=".93" />{[40, 120, 300, 930, 1040, 1140].map((x, i) => <Pine key={x} x={x} s={.8 + r(i) * .6} />)}<path d="M0 270Q300 240 600 268T1200 262V300H0Z" fill="#fff" /></>,
  newyear: <>{Array.from({ length: 32 }, (_, i) => { const h = 50 + r(i) * 150; return <g key={i}><rect x={i * 38} y={300 - h} width="35" height={h} fill="#0a0a28" />{[0, 1, 2, 3].map(j => <rect key={j} x={i * 38 + 6 + (j % 2) * 14} y={300 - h + 10 + r(i * 5 + j) * (h - 20)} width="5" height="6" fill="#ffcf5c" opacity=".8" />)}</g> })}</>,
  valentine: <><path d="M0 240Q300 180 600 230T1200 215V300H0Z" fill="#5c1236" opacity=".8" /><path d="M0 266Q300 230 600 262T1200 250V300H0Z" fill="#3a0a22" />{[100, 360, 700, 1050].map((x, i) => <path key={x} transform={`translate(${x} ${230 + (i % 2) * 20}) scale(${1.4 + i % 3 * .5})`} d="M0 -6C-12 -22 -26 -4 0 14C26 -4 12 -22 0 -6Z" fill="#ff4d8d" opacity=".25" />)}</>,
  halloween: <><path d="M0 262Q300 236 600 262T1200 250V300H0Z" fill="#07030c" />{[60, 230, 880, 1100].map((x, i) => <Bare key={x} x={x} s={.9 + r(i) * .7} />)}</>,
  ramadan: <g fill="#021412"><path d="M530 300V210a70 70 0 0 1 140 0V300z" /><rect x="520" y="260" width="160" height="40" /><rect x="470" y="130" width="16" height="170" /><circle cx="478" cy="124" r="12" /><rect x="714" y="130" width="16" height="170" /><circle cx="722" cy="124" r="12" /><path d="M0 270Q200 250 400 272V300H0zM800 272Q1000 246 1200 268V300H800z" /><path d="M200 300v-40a40 40 0 0 1 80 0v40zM930 300v-50a50 50 0 0 1 100 0v50z" /></g>,
  after: <path d="M0 250Q300 200 600 245T1200 230V300H0Z" fill="var(--glow1)" opacity=".28" /> }
SCENE.eid = SCENE.ramadan
SCENE.easter = <><path d="M0 250Q300 200 600 245T1200 230V300H0Z" fill="#cfeee0" /><path d="M0 272Q350 240 700 268T1200 258V300H0Z" fill="#b8e3cf" />{[120, 420, 760, 1010].map((x, i) => <g key={x} transform={`translate(${x} ${258 - (i % 2) * 12})`}><ellipse rx="15" ry="20" fill={['#f7c6d9', '#cdb8f0', '#fbe38a', '#a8e0cb'][i]} /><path d="M-14 -2Q0 6 14 -2M-12 8Q0 16 12 8" stroke="#fff" strokeWidth="3" fill="none" opacity=".85" /></g>)}</>
// The page-level scene is deliberately quiet: low opacity, short, faded at the top, so it sets a mood without competing with the content.
export default function Scene({ k }) {
  const orb = k === 'halloween' ? 'fullmoon' : k === 'ramadan' || k === 'eid' ? 'moon' : null
  return (<div aria-hidden="true" className="pointer-events-none">
    {k !== 'valentine' && Array.from({ length: 36 }, (_, i) => <span key={k + i} className="fixed z-0 rounded-full tw" style={{ background: 'var(--gold)', left: r(i + 3) * 100 + '%', top: r(i + 9) * 55 + '%', width: 1 + r(i) * 2, height: 1 + r(i) * 2, animationDelay: -r(i + 5) * 3 + 's' }} />)}
    {orb && <Icon n={orb} size={72} className="fixed z-0 floaty hidden sm:block opacity-70" style={{ top: '9vh', right: '7vw' }} />}
    <svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" className="fixed bottom-0 left-0 w-full h-[24vh] z-0" style={{ opacity: .2, WebkitMaskImage: 'linear-gradient(to top,#000 55%,transparent)', maskImage: 'linear-gradient(to top,#000 55%,transparent)' }}>{SCENE[k] || SCENE.after}</svg></div>)
}
