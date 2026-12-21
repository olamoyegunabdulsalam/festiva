import React from 'react'
import { Link } from 'react-router-dom'
import { CONTACT_EMAIL, PORTFOLIO_URL } from '../config.js'
const H2 = 'font-serif text-2xl mb-2', P = 'opacity-90 leading-relaxed'
export function Contact() {
  return (<article className="max-w-2xl mx-auto space-y-6 min-w-0"><header className="space-y-2"><h1 className="font-serif text-3xl sm:text-4xl text-[var(--accent)]">Contact</h1>
    <p className={P}>Questions, a bug to report, or an idea for Festiva? The quickest way to reach us is the feedback form. You do not need an account.</p></header>
    <section className="card space-y-3"><h2 className={H2}>Ways to get in touch</h2>
      <ul className="space-y-2 list-disc pl-5"><li><Link className="underline" to="/feedback">Send feedback</Link>: share what you liked, what could be better, and add your email if you would like a reply.</li>
        {CONTACT_EMAIL && <li>Email: <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>}
        {PORTFOLIO_URL && <li>Creator: <a className="underline" href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">Abdulsalam</a></li>}</ul></section>
    <section><h2 className={H2}>Privacy requests</h2><p className={P}>To ask us to remove a greeting link you created, send us the link through the <Link className="underline" to="/feedback">feedback form</Link>. Read how your data is handled in the <Link className="underline" to="/privacy">Privacy Policy</Link>.</p></section></article>)
}
export function Privacy() {
  return (<article className="max-w-2xl mx-auto space-y-6 min-w-0"><header className="space-y-2"><h1 className="font-serif text-3xl sm:text-4xl text-[var(--accent)]">Privacy Policy</h1>
    <p className="text-sm opacity-70">Last updated 19 December 2026</p>
    <p className={P}>Festiva keeps as little information as it can. This page explains exactly what is stored, where, and why.</p></header>
    <section><h2 className={H2}>Greeting cards you share</h2>
      <p className={P}>When you copy or share a greeting link, Festiva saves the recipient’s name, your name, the greeting text (including any personal note you wrote), the occasion, tone and card design in our database, so the link can open for the person you send it to. Anyone who has the link can see that card. Links stop working after about one year, and expired greetings are removed from the database. If our server is unavailable, the link may instead carry the names and choices inside the link itself, and we do not store those.</p>
      <p className={P + ' mt-2'}>When a greeting link is shared in a chat app, the app may fetch a preview that shows the names on the card.</p></section>
    <section><h2 className={H2}>Anonymous visit statistics</h2>
      <p className={P}>Festiva counts visits and actions (such as page views, cards created, downloaded or shared, and reflections saved) using a random visitor ID kept in your browser’s local storage. These statistics do not include names or messages. You can choose “No cookies” in the notice, or turn on your browser’s Do Not Track setting, and Festiva will not record them. Festiva does not use advertising or tracking cookies.</p></section>
    <section><h2 className={H2}>Feedback</h2>
      <p className={P}>If you send feedback, we store your rating, the feature you chose, your comments and the date. If you add an email address, we store it only so we can reply to you.</p></section>
    <section><h2 className={H2}>Protecting the site from abuse</h2>
      <p className={P}>To limit spam, Festiva keeps a one-way scrambled code made from your network address, together with a request count, for up to a few hours. It cannot be turned back into your address.</p></section>
    <section><h2 className={H2}>Saved items stay on your device</h2>
      <p className={P}>Reflections and quotes you save are kept in your browser’s local storage on your own device. We do not receive them. Clearing your browser data removes them.</p></section>
    <section><h2 className={H2}>Services we use</h2>
      <p className={P}>Festiva is hosted on Vercel and uses a Neon database. These providers process the data described above on our behalf and may keep standard server logs.</p></section>
    <section><h2 className={H2}>Your choices</h2>
      <p className={P}>You can stop statistics at any time, clear saved items from the Saved page, and ask us to remove a greeting link through the <Link className="underline" to="/contact">Contact</Link> page. Please do not put sensitive information in greeting cards or feedback.</p></section></article>)
}
