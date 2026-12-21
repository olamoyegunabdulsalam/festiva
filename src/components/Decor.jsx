import React, { useRef, useState } from 'react'; import { Icon } from './Icons.jsx'
const SET = { christmas: ['tree', 'star', 'gift', 'bell', 'cookie', 'cane', 'flake', 'gift'], newyear: ['firework', 'glass', 'star', 'firework', 'glass', 'star', 'firework', 'star'], valentine: ['heart', 'rose', 'mail', 'heart', 'rose', 'heart', 'mail', 'heart'],
  ramadan: ['moon', 'lantern', 'star', 'lantern', 'moon', 'star', 'lantern', 'star'], halloween: ['pumpkin', 'ghost', 'fullmoon', 'pumpkin', 'ghost', 'pumpkin', 'ghost', 'star'], eid: ['moon', 'lantern', 'star', 'lantern', 'moon', 'star', 'lantern', 'star'], easter: ['egg', 'tulip', 'egg', 'star', 'tulip', 'egg', 'tulip', 'egg'], after: ['star', 'gift', 'firework', 'heart', 'star', 'firework'] }
const POS = [[4, 18], [90, 28], [8, 62], [93, 70], [48, 8], [20, 86], [76, 88], [60, 48]]
function Item({ pos, children, label }) {
  const [o, setO] = useState({ x: 0, y: 0 }), [lit, setLit] = useState(false), s = useRef(null)
  const down = e => { e.currentTarget.setPointerCapture(e.pointerId); s.current = { x: e.clientX, y: e.clientY, m: false } }
  const move = e => { const a = s.current; if (!a) return; const dx = e.clientX - a.x, dy = e.clientY - a.y; if (Math.abs(dx) + Math.abs(dy) > 5) a.m = true; if (a.m) setO({ x: dx, y: dy }) }
  const up = () => { const a = s.current; s.current = null; if (!a) return; setLit(true); setTimeout(() => setLit(false), 700); if (a.m) setTimeout(() => setO({ x: 0, y: 0 }), 600) }
  return <button aria-label={label} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} className={`fixed z-[15] ${pos} select-none ${lit ? 'glow' : ''}`}
    style={{ touchAction: 'none', transform: `translate(${o.x}px,${o.y}px)`, transition: s.current ? 'none' : 'transform .5s cubic-bezier(.3,1.4,.5,1)', cursor: 'grab' }}><span className="floaty block">{children}</span></button>
}
export default function Decor({ season }) {
  const k = season.key, list = [...(SET[k] || SET.after)]
  if (season.mix) list.splice(0, 3, 'tree', 'bell', 'gift') // late-December: a little Christmas still lingers
  return (<>
    {list.map((n, i) => <Icon key={k + i} n={n} size={28 + i % 3 * 12} className={`fixed z-[1] pointer-events-none floaty${[5, 6].includes(i) ? '' : ' hidden sm:block'}`} style={{ left: POS[i][0] + '%', top: POS[i][1] + '%', opacity: .34, filter: i % 2 ? 'blur(1.2px)' : 'none', animationDuration: 5 + i * 1.3 + 's', animationDelay: -i * 1.7 + 's', '--r': (i % 2 ? 9 : -9) + 'deg' }} />)}
    <Item pos="right-3 top-40" label="Decoration, drag me"><Icon n={list[1]} size={52} /></Item>
    <Item pos="left-3 bottom-28 hidden sm:block" label="Decoration, drag me"><Icon n={list[0]} size={46} /></Item>
  </>)
}
