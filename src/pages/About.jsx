import React, { useState } from 'react'; import { optedOut, setOptOut } from '../lib/analytics.js'
export default function About() {
  const [out, setOut] = useState(optedOut())
  return (<div className="max-w-2xl space-y-4"><h1 className="font-serif text-3xl text-[var(--accent)]">About Festiva</h1>
    <p>Festiva is a seasonal space for daily inspiration and personalized greeting cards. No accounts, ever.</p>
    <h2 className="font-serif text-xl">Privacy</h2>
    <p>Saved words and quotes stay in your browser only. Greetings you choose to create are stored so their link works; they expire after a year.</p>
    <p>We run anonymous analytics: a random ID in your browser, page names and feature actions (e.g. “card downloaded”). We never record names, emails, phone numbers, location or the contents of any greeting. Browsers sending Do Not Track are respected.</p>
    <button className="btn" onClick={() => { setOptOut(!out); setOut(!out) }}>{out ? 'Analytics off — turn on' : 'Turn analytics off'}</button></div>)
}
