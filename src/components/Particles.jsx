import React, { useEffect, useRef } from 'react'
const COL = ['#D6A84F', '#c2185b', '#1d2b53', '#741B26', '#0f7a5f'], PET = ['#f7c6d9', '#cdb8f0', '#f2d96b', '#a8e0cb'], DUST = { halloween: '#d9731a', ramadan: '#0f7a5f', eid: '#D6A84F', after: '#D6A84F' }
export default function Particles({ season, kind: K, dens = 1 }) {
  const ref = useRef()
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current, x = c.getContext('2d'), kind = K || season.particles.kind; let raf, w, h, t = 0, fx = []
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight }; size(); addEventListener('resize', size)
    const n = (innerWidth < 640 ? 70 : 150) * (kind === 'snow' ? 1 : .6) * dens
    const mk = () => ({ x: Math.random() * w, y: Math.random() * h, z: Math.random(), d: Math.random() * 9, c: COL[Math.random() * 5 | 0], s: Math.random() * 360 })
    const p = Array.from({ length: n }, mk), wind = () => Math.sin(t / 220) * .6
    const burst = () => { const bx = w * (.15 + Math.random() * .7), by = h * (.1 + Math.random() * .4), col = COL[Math.random() * 4 | 0]
      for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283, v = 2 + Math.random() * 2.5; fx.push({ x: bx, y: by, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: col }) } }
    const tick = () => { t++; x.clearRect(0, 0, w, h)
      for (const q of p) { const r = .8 + q.z * 3
        if (kind === 'snow') { q.y += .4 + q.z * 1.4; q.x += Math.sin((q.y + q.d) / 38) * .5 + wind() * q.z; x.globalAlpha = .3 + q.z * .5; x.fillStyle = '#9fb4c9'; x.shadowBlur = 0; x.beginPath(); x.arc(q.x, q.y, r, 0, 7); x.fill() }
        else if (kind === 'hearts') { q.y -= .5 + q.z; q.x += Math.sin((q.y + q.d) / 30) * .7; x.globalAlpha = .22 + q.z * .4; x.fillStyle = '#d9487c'; x.font = `${8 + q.z * 22}px serif`; x.fillText('♥', q.x, q.y); if (q.y < -30) q.y = h + 10 }
        else if (kind === 'petals') { q.y += .35 + q.z * .8; q.x += Math.sin((q.y + q.d) / 40) * .8; q.s += 1.5; x.globalAlpha = .5 + q.z * .4; x.fillStyle = PET[(q.d | 0) % 4]; x.save(); x.translate(q.x, q.y); x.rotate(q.s / 57); x.beginPath(); x.ellipse(0, 0, r * 1.6, r * .9, 0, 0, 7); x.fill(); x.restore() }
        else if (kind === 'party') { q.y += .8 + q.z * 1.6; q.s += 4; q.x += Math.sin(q.y / 30 + q.d) * 1.1; x.globalAlpha = .9; x.fillStyle = q.c; x.save(); x.translate(q.x, q.y); x.rotate(q.s / 57); x.fillRect(-r, -r / 2, r * 2.4, r); x.restore() }
        else { q.y -= .25 + q.z * .5; x.globalAlpha = .25 + q.z * .45; x.fillStyle = DUST[season.key] || '#D6A84F'; x.beginPath(); x.arc(q.x, q.y, r * .8, 0, 7); x.fill(); if (q.y < -5) q.y = h }
        if (q.y > h + 10 && kind !== 'gold' && kind !== 'hearts') { q.y = -10; q.x = Math.random() * w } }
      if (kind === 'party' && t % 110 === 0) burst()
      fx = fx.filter(f => f.l > 0); for (const f of fx) { f.x += f.vx; f.y += f.vy; f.vx *= .97; f.vy = f.vy * .97 + .045; f.l -= .014; x.globalAlpha = f.l; x.fillStyle = f.c; x.beginPath(); x.arc(f.x, f.y, 2, 0, 7); x.fill() }
      x.shadowBlur = 0; raf = requestAnimationFrame(tick) }
    tick(); return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) }
  }, [season.key])
  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 z-[1] pointer-events-none" />
}
