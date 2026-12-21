import React, { useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { activeSeason } from './lib/season.js'
import { track } from './lib/analytics.js'
import Particles from './components/Particles.jsx'
import Home from './pages/Home.jsx'; import Create from './pages/Create.jsx'; import Greeting from './pages/Greeting.jsx'; import Quote from './pages/Quote.jsx'
import Saved from './pages/Saved.jsx'; import Admin from './pages/Admin.jsx';
import useSeo from './seo/useSeo.js'; import { FESTIVALS } from './seo/data.js'; import Festival, { Festivals } from './pages/Festival.jsx'; import About from './pages/About.jsx'
import Header from './components/Header.jsx'; import Footer from './components/Footer.jsx'; import Feedback from './pages/Feedback.jsx'; import { Contact, Privacy } from './pages/Info.jsx'
import Decor from './components/Decor.jsx'; import Scene from './components/Scene.jsx'; 
import Daily from './pages/Daily.jsx'
import Consent from './components/Consent.jsx'

export default function App() {
  const season = activeSeason(), loc = useLocation(); useSeo(loc.pathname)
  useEffect(() => { document.documentElement.dataset.theme = season.key }, [season.key])
  useEffect(() => { if (!loc.pathname.startsWith('/admin')) track('page_view', loc.pathname.startsWith('/greeting/') ? '/greeting' : loc.pathname) }, [loc.pathname])
  if (loc.pathname.startsWith('/admin')) return <Admin />
  return (<>
    <Scene k={season.key} /><Particles season={season} />{season.mix && <Particles season={season} kind="snow" dens={.35} />}<Decor season={season} />
    <Header />
    <main className="relative z-10 max-w-5xl mx-auto px-4 py-8">
      <div key={loc.pathname} className="page"><Routes>
        <Route path="/" element={<Home season={season} />} />
        <Route path="/daily" element={<Daily />} />
        <Route path="/create" element={<Create season={season} />} />
        <Route path="/greeting/:slug" element={<Greeting />} /><Route path="/card" element={<Greeting />} /><Route path="/quote" element={<Quote />} /><Route path="/r/:code" element={<Quote />} /><Route path="/c/:code" element={<Greeting />} /><Route path="/g/:slug" element={<Greeting />} />
        <Route path="/saved" element={<Saved />} />
        {FESTIVALS.map(f => <Route key={f.slug} path={'/' + f.slug} element={<Festival slug={f.slug} />} />)}
        <Route path="/festivals" element={<Festivals />} /><Route path="/about" element={<About />} /><Route path="/feedback" element={<Feedback />} /><Route path="/contact" element={<Contact />} /><Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<p>Page not found. <Link className="underline" to="/">Go home</Link></p>} />
      </Routes></div>
    </main>
    <Footer />
    <Consent season={season} />
  </>)
}
