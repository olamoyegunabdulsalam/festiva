import React, { useState } from 'react'; import { Link } from 'react-router-dom'; import { setOptOut } from '../lib/analytics.js'; import { Icon } from './Icons.jsx'
const JOKE = { christmas: 'Will you leave Santa some cookies this Christmas?', newyear: 'New year, new cookies. Resolution: stay anonymous.', valentine: 'Roses are red, cookies are sweet. Can we count you in?', ramadan: 'Sweet treats are for iftar. Cookies are for counting visits.', halloween: 'Trick or treat? Cookies, please. Nothing spooky inside.', eid: 'Eid treats are for sharing. Can we count your visit?', easter: 'Easter egg hunt: we only count visits, nothing hidden.', after: 'Cookie time! Care to share a few crumbs?' }
export default function Consent({ season }) {
  const [show, setShow] = useState(() => { try { return !localStorage.getItem('festiva_notice') } catch { return false } })
  if (!show) return null
  const close = () => { try { localStorage.setItem('festiva_notice', '1') } catch {} setShow(false) }
  return (<div role="dialog" aria-label="Cookie notice" className="toast fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-30 card !p-4 text-sm" style={{ position: 'fixed' }}>
    <div className="flex gap-3 items-start"><Icon n="cookie" size={34} className="flex-none floaty" /><div><p className="font-semibold">{JOKE[season.key] || JOKE.after}</p><p className="opacity-75 mt-1">We keep anonymous visit stats. Greeting links you share store the names and message so the link can open. <Link className="underline" to="/privacy">Privacy Policy</Link></p></div></div>
    <div className="flex gap-2 mt-3"><button className="btn btn-p !min-h-9 !py-1 text-sm" onClick={close}>Sure, cookies</button><button className="btn !min-h-9 !py-1 text-sm" onClick={() => { setOptOut(true); close() }}>No cookies</button></div></div>)
}
