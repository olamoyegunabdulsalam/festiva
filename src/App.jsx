import React, { useEffect } from 'react'
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { activeSeason } from './lib/season.js'
import { track } from './lib/analytics.js'
import Particles from './components/Particles.jsx'
import Home from './pages/Home.jsx'; import Create from './pages/Create.jsx'; import Greeting from './pages/Greeting.jsx'; import Quote from './pages/Quote.jsx'
import Saved from './pages/Saved.jsx'; import Admin from './pages/Admin.jsx';
import Decor from './components/Decor.jsx'; import Scene from './components/Scene.jsx'; import logo from './assets/festiva-logo.png'
import Daily from './pages/Daily.jsx'
import Consent from './components/Consent.jsx'

const nav = [['/', 'Home'], ['/daily', 'Daily Reflection'], ['/create', 'Greetings'], ['/saved', 'Saved']]
export default function App() {
  const season = activeSeason(), loc = useLocation()
  useEffect(() => { document.documentElement.dataset.theme = season.key }, [season.key])
  useEffect(() => { if (!loc.pathname.startsWith('/admin')) track('page_view', loc.pathname.startsWith('/greeting/') ? '/greeting' : loc.pathname) }, [loc.pathname])
  if (loc.pathname.startsWith('/admin')) return <Admin />
  return (<>
    <Scene k={season.key} /><Particles season={season} />{season.mix && <Particles season={season} kind="snow" dens={.35} />}<Decor season={season} />
    <header className="hdr sticky top-3 z-20 mx-3 sm:mx-auto max-w-5xl rounded-3xl mt-3">
      <div className="max-w-5xl mx-auto px-4 py-2 flex flex-wrap items-center gap-x-4 gap-y-1">
        <Link to="/" className="mr-auto" aria-label="Festiva home"><img src={logo} alt="Festiva" className="h-10 rounded-xl" /></Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-3 text-sm order-3 w-full sm:order-none sm:w-auto overflow-x-auto">
          {nav.map(([to, l]) => <NavLink key={to} to={to} end className={({ isActive }) => `py-2 whitespace-nowrap ${isActive ? 'text-[var(--accent)] font-bold' : 'opacity-80 hover:opacity-100'}`}>{l}</NavLink>)}
        </nav>
        <Link to="/create" className="btn btn-p text-sm">Create a Greeting</Link>
      </div>
    </header>
    <main className="relative z-10 max-w-5xl mx-auto px-4 py-8">
      <div key={loc.pathname} className="page"><Routes>
        <Route path="/" element={<Home season={season} />} />
        <Route path="/daily" element={<Daily />} />
        <Route path="/create" element={<Create season={season} />} />
        <Route path="/greeting/:slug" element={<Greeting />} /><Route path="/card" element={<Greeting />} /><Route path="/quote" element={<Quote />} /><Route path="/r/:code" element={<Quote />} /><Route path="/c/:code" element={<Greeting />} /><Route path="/g/:slug" element={<Greeting />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="*" element={<p>Page not found. <Link className="underline" to="/">Go home</Link></p>} />
      </Routes></div>
    </main>
    <footer className="relative z-10 border-t border-[var(--gold)] mt-10 py-8 text-sm text-center space-y-1">
      <p className="font-serif text-xl text-[var(--accent)]">Festiva</p><p>Celebrate Every Moment.</p>
      <p>© {new Date().getFullYear()} Festiva</p>
      <p>Created by <a className="underline" href={import.meta.env.VITE_PORTFOLIO_URL || '#'} target="_blank" rel="noopener noreferrer">Abdulsalam</a></p>
    </footer>
    <Consent season={season} />
  </>)
}
