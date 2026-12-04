import React, { useState } from 'react'; import { loadSaved, toggleSaved, clearSaved } from '../lib/storage.js'
export default function Saved() {
  const [items, setItems] = useState(loadSaved)
  return (<div className="space-y-4"><h1 className="font-serif text-3xl text-[var(--accent)]">Saved</h1>
    <p className="text-sm">Saved items live on this browser and device only. Clearing browser data removes them.</p>
    {!items.length && <p className="card">Nothing saved yet. Tap “Save” on a word or quote.</p>}
    {items.map(i => <article key={i.id} className="card"><h2 className="font-serif text-xl">{i.title}</h2><p>{i.text}</p>
      <button className="btn mt-3" onClick={() => { toggleSaved(i); setItems(loadSaved()) }}>Remove</button></article>)}
    {!!items.length && <button className="btn" onClick={() => { if (confirm('Clear all saved items?')) { clearSaved(); setItems([]) } }}>Clear all</button>}</div>)
}
