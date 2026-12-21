import React from 'react'
import { Link } from 'react-router-dom'
import { OWNER } from '../seo/data.js'
export default function About() {
  return (<article className="space-y-6 max-w-3xl mx-auto min-w-0">
    <header className="space-y-3"><p className="text-xs tracking-[.2em] uppercase opacity-70">Festiva</p><h1 className="font-serif font-extrabold text-3xl sm:text-5xl text-[var(--accent)] leading-tight">About Festiva</h1>
      <p className="opacity-90 leading-relaxed">Festiva is a small web app for sending thoughtful greetings. It brings together personalised greeting cards, a daily reflection, a daily challenge and a theme that changes with the season, from Christmas and New Year to Valentine’s Day, Ramadan and Halloween.</p></header>
    <section><h2 className="font-serif text-2xl mb-2">What you can do on Festiva</h2>
      <ul className="space-y-2 list-disc pl-5 opacity-90"><li><Link className="underline" to="/create">Create a personalised greeting card</Link>, then download it or share a link.</li><li><Link className="underline" to="/daily">Read today’s reflection</Link> and take the daily challenge.</li><li><Link className="underline" to="/festivals">Browse wishes and messages</Link> for Christmas, New Year, Valentine’s Day, Ramadan, Eid, Easter and Halloween.</li></ul></section>
    <section><h2 className="font-serif text-2xl mb-2">Who made it</h2>
      <p className="opacity-90 leading-relaxed">Festiva was created by {OWNER.url ? <a className="underline" href={OWNER.url} target="_blank" rel="noopener noreferrer">{OWNER.name}</a> : OWNER.name}.</p></section>
  </article>)
}
