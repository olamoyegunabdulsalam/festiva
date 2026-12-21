import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa'
import logo from '../assets/festiva-logo.png'
import { FESTIVALS } from '../seo/data.js'
// One header all year: ivory, the real logo, the same navigation in every season. Only the page decoration changes with the season.
export default function Header() {
  const [menu, setMenu] = useState(false), [wishes, setWishes] = useState(false), [sub, setSub] = useState(false), loc = useLocation(), dd = useRef(null)
  const wishesOn = loc.pathname === '/festivals' || FESTIVALS.some(f => loc.pathname === '/' + f.slug)
  useEffect(() => { setMenu(false); setWishes(false); setSub(false) }, [loc.pathname])
  useEffect(() => {
    const out = e => { if (dd.current && !dd.current.contains(e.target)) setWishes(false) }, esc = e => { if (e.key === 'Escape') { setWishes(false); setMenu(false) } }
    document.addEventListener('pointerdown', out); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', esc) } }, [])
  const cls = ({ isActive }) => `nav-link${isActive ? ' on' : ''}`
  return (<header className="site-hdr">
    <div className="hdr-in">
      <Link to="/" className="hdr-logo" aria-label="Festiva home"><img src={logo} alt="Festiva" width="135" height="40" /></Link>
      <nav aria-label="Main" className="hdr-nav">
        <NavLink to="/" end className={cls}>Home</NavLink><NavLink to="/daily" className={cls}>Daily</NavLink>
        <div className="dd" ref={dd}>
          <button type="button" className={`nav-link${wishesOn ? ' on' : ''}`} aria-haspopup="true" aria-expanded={wishes} aria-controls="wishes-menu" onClick={() => setWishes(!wishes)}>Wishes <FaChevronDown size={11} aria-hidden="true" /></button>
          {wishes && <ul id="wishes-menu" className="dd-menu"><li><Link className="all" to="/festivals">All wishes</Link></li>{FESTIVALS.map(f => <li key={f.slug}><NavLink to={'/' + f.slug} className={({ isActive }) => isActive ? 'on' : ''}>{f.name}</NavLink></li>)}</ul>}
        </div>
        <NavLink to="/saved" className={cls}>Saved</NavLink>
      </nav>
      <div className="hdr-actions">
        <Link to="/create" className="btn btn-p">Create a Greeting</Link>
        <button type="button" className="burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)}>{menu ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}</button>
      </div>
    </div>
    {menu && <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
      <NavLink to="/" end className={({ isActive }) => isActive ? 'on' : ''}>Home</NavLink><NavLink to="/daily" className={({ isActive }) => isActive ? 'on' : ''}>Daily</NavLink>
      <button type="button" className={`nav-link${wishesOn ? ' on' : ''}`} aria-expanded={sub} aria-controls="mobile-wishes" onClick={() => setSub(!sub)}>Wishes <FaChevronDown size={12} aria-hidden="true" style={{ transform: sub ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} /></button>
      {sub && <div id="mobile-wishes" className="sub"><Link to="/festivals" style={{ gridColumn: '1 / -1', fontWeight: 700 }}>All wishes</Link>{FESTIVALS.map(f => <NavLink key={f.slug} to={'/' + f.slug} className={({ isActive }) => isActive ? 'on' : ''}>{f.name}</NavLink>)}</div>}
      <NavLink to="/saved" className={({ isActive }) => isActive ? 'on' : ''}>Saved</NavLink>
    </nav>}
  </header>)
}
