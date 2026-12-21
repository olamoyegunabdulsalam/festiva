// SEO single source of truth. Used by the app (src/seo/useSeo.js and the festival pages) AND by scripts/prerender.js at build time,
// so what search engines read in the raw HTML is the same text people see on the page.
// To set your real address: add SITE_URL (e.g. https://festiva.buildwithabdul.name.ng) in Vercel -> Environment Variables.
const DEFAULT_SITE = 'https://festiva.buildwithabdul.name.ng'
const env = (typeof process !== 'undefined' && process.env) || {}, vite = (typeof import.meta !== 'undefined' && import.meta.env) || {}
export const SITE_URL = String(env.SITE_URL || vite.VITE_SITE_URL || DEFAULT_SITE).replace(/\/+$/, '')
export const BRAND = 'Festiva'
export const OWNER = { name: 'Abdulsalam', url: vite.VITE_PORTFOLIO_URL || env.VITE_PORTFOLIO_URL || '' }
export const GOOGLE_VERIFICATION = vite.VITE_GOOGLE_VERIFICATION || env.VITE_GOOGLE_VERIFICATION || '' // optional: Search Console "HTML tag" token
export const OG_IMAGE = `${SITE_URL}/og.png`

// ---- one page per celebration (each becomes its own crawlable URL) ---------------------------------------------------
// `occasion` = the greeting-maker occasion to open (only christmas, newyear, valentine, ramadan, halloween have designs today).
export const FESTIVALS = [
  { slug: 'christmas', name: 'Christmas', occasion: 'christmas', date: '25 December',
    title: 'Christmas Greeting Cards & Wishes | Festiva', description: 'Make a personalised Christmas greeting card in a minute, and find warm Christmas wishes to send on WhatsApp, Instagram or by message.',
    h1: 'Christmas greeting cards and wishes',
    intro: ['Festiva makes it easy to send a Christmas greeting that feels personal. Pick a Christmas design, add the names, choose a tone from heartfelt to funny, then download the card as an image or share a link on WhatsApp.', 'Not sure what to say? Start with the Christmas wishes below, then add one line only you could write. Festiva’s Daily Reflection also shares a new Christmas thought every day through December.'],
    ideas: ['Name one thing you appreciate about the person, not just “Merry Christmas”.', 'Mention a shared memory from this year, however small.', 'Keep it short: three or four sentences is plenty.', 'Close with a wish for the new year, such as rest, health or a good surprise.'],
    faqs: [['What should I write in a Christmas card?', 'Keep it short and personal: a warm greeting, one thing you appreciate about the person and a wish for their year ahead. Festiva writes a first draft in the tone you choose, and you can add your own line.'], ['Can I send a Christmas card on WhatsApp?', 'Yes. Create your card on Festiva, then download it as an image or copy a link and share it on WhatsApp, Instagram or by message.'], ['When is Christmas Day?', 'Christmas Day is on 25 December.']], related: ['new-year', 'easter', 'valentines-day'] },
  { slug: 'new-year', name: 'New Year', occasion: 'newyear', date: '1 January',
    title: 'New Year Greeting Cards & Wishes | Festiva', description: 'Create a personalised New Year greeting card and find hopeful New Year wishes and messages to share with family, friends and colleagues.',
    h1: 'New Year greeting cards and wishes',
    intro: ['A new year is a good reason to tell people they matter. With Festiva you can make a personalised New Year card in a minute, then download it or share a link with family, friends and colleagues.', 'Use the New Year wishes below as a starting point, and add a line about what you are grateful for or hoping for. Daily Reflection on Festiva also offers a New Year thought each day around the turn of the year.'],
    ideas: ['Thank the person for something specific from the past year.', 'Wish them one realistic thing, such as rest, health or steady progress.', 'Keep resolutions out of it unless you know they enjoy them.', 'For colleagues, choose the professional tone and keep it warm and brief.'],
    faqs: [['What should I write in a New Year card?', 'Thank the person for something from the past year, then share one hope for the year ahead. Short and sincere works better than long and formal.'], ['Can I make a New Year card for a colleague or client?', 'Yes. Choose the professional tone in the Festiva greeting maker for a polite, warm message, then download the card or share the link.'], ['When is New Year’s Day?', 'New Year’s Day is on 1 January.']], related: ['christmas', 'valentines-day', 'halloween'] },
  { slug: 'valentines-day', name: 'Valentine’s Day', occasion: 'valentine', date: '14 February',
    title: 'Valentine’s Day Cards & Love Messages | Festiva', description: 'Make a personalised Valentine’s Day card in a minute and find sweet love messages for your partner, a friend or someone you care about.',
    h1: 'Valentine’s Day cards and love messages',
    intro: ['Say it with a card that sounds like you. Festiva lets you make a personalised Valentine’s Day card, choose a romantic or friendly tone, and share it as an image or a link.', 'Below you will find Valentine’s Day messages for partners and for friends. Change a few words to make them yours, and add the detail only the two of you would know.'],
    ideas: ['Mention one small thing they do that you notice and love.', 'Use a shared joke or memory instead of a generic line.', 'Valentine’s Day is for friends and family too: pick the friendly tone.', 'Be honest rather than dramatic. Simple lines feel more real.'],
    faqs: [['What should I write in a Valentine’s Day card?', 'Name something specific you love about the person, add a shared memory if you can, and keep the tone natural. Festiva offers a romantic tone and a friendly tone as starting points.'], ['Can I send a Valentine’s card to a friend?', 'Yes. Many people use the day to appreciate friends and family as well as partners. Choose the friendly tone in the greeting maker.'], ['When is Valentine’s Day?', 'Valentine’s Day is on 14 February.']], related: ['christmas', 'new-year', 'easter'] },
  { slug: 'ramadan', name: 'Ramadan', occasion: 'ramadan', date: 'moves each year',
    title: 'Ramadan Kareem Greeting Cards & Wishes | Festiva', description: 'Create a personalised Ramadan Kareem greeting card and find thoughtful Ramadan wishes and messages to share with family, friends and neighbours.',
    h1: 'Ramadan Kareem greeting cards and wishes',
    intro: ['Ramadan is a month of patience, gratitude and giving, and a kind message can mean a lot. Festiva lets you make a personalised Ramadan Kareem card and share it as an image or a link.', 'The Ramadan wishes below are written to be simple and sincere. Festiva’s Daily Reflection also offers a short thought each day of the season, on themes such as patience, gratitude, charity and community.'],
    ideas: ['Keep the wish simple: peace, patience, health and time with loved ones.', 'Mention something you admire in the person, such as their generosity or kindness.', 'Greet neighbours and colleagues too. A short message is welcome.', 'Add a line of thanks for support or kindness received during the month.'],
    faqs: [['What is Ramadan?', 'Ramadan is the ninth month of the Islamic calendar. Muslims fast from dawn to sunset, and the month is also a time for prayer, charity and reflection.'], ['What do you say to greet someone during Ramadan?', 'Ramadan Mubarak and Ramadan Kareem are the most common greetings. Both express good wishes for the month.'], ['When does Ramadan start?', 'Ramadan follows the lunar Islamic calendar, so it begins about 11 days earlier each year. The exact start depends on the sighting of the moon.']], related: ['eid', 'christmas', 'new-year'] },
  { slug: 'eid', name: 'Eid', occasion: '', date: 'moves each year',
    title: 'Eid Mubarak Wishes & Greeting Messages | Festiva', description: 'Find warm Eid Mubarak wishes and messages to send to family and friends, and make a personalised greeting card with Festiva.',
    h1: 'Eid Mubarak wishes and greeting messages',
    intro: ['Eid is a day for gratitude, family and sharing, and a heartfelt message is part of the celebration. Use the Eid Mubarak wishes below as they are, or make them your own.', 'You can pair your wish with a personalised card from Festiva’s greeting maker and share it as an image or a link. Festiva’s Daily Reflection also shares an Eid thought on Eid days.'],
    ideas: ['Start with “Eid Mubarak” and add the person’s name.', 'Thank them for something specific from the past month.', 'Include the whole family in the wish when you can.', 'Keep it warm and short, then follow up with a call or a visit.'],
    faqs: [['What does Eid Mubarak mean?', 'Eid Mubarak means “blessed Eid” and is the traditional greeting exchanged during Eid.'], ['What is Eid al-Fitr?', 'Eid al-Fitr is the festival that marks the end of Ramadan. It is celebrated with prayers, family gatherings, food and giving to others.'], ['How do you reply to Eid Mubarak?', 'You can reply with “Eid Mubarak to you too” or a simple thank you, and add a wish for the person and their family.']], related: ['ramadan', 'christmas', 'easter'] },
  { slug: 'easter', name: 'Easter', occasion: '', date: 'moves each year',
    title: 'Easter Greeting Messages & Wishes | Festiva', description: 'Find thoughtful Easter wishes and short greeting messages to send to family and friends, and make a personalised greeting card with Festiva.',
    h1: 'Easter greeting messages and wishes',
    intro: ['Easter is a season of renewal, hope and gratitude, and a short message can lift someone’s day. Use the Easter wishes below as they are, or adapt them for your family, church community or friends.', 'You can pair your message with a personalised card from Festiva’s greeting maker and share it as an image or a link. Festiva’s Daily Reflection also offers an Easter thought on Easter weekend.'],
    ideas: ['Choose a theme: hope, renewal, forgiveness or gratitude.', 'Add the person’s name and one thing you appreciate about them.', 'For a church or community group, keep the message simple and inclusive.', 'A short message plus a call is better than a long message alone.'],
    faqs: [['What is Easter?', 'Easter is the Christian celebration of the resurrection of Jesus Christ. It falls on a Sunday that changes every year, in March or April for Western churches.'], ['What should I write in an Easter card?', 'Keep it warm and brief: a greeting, a wish for hope or renewal, and one personal line for the person you are writing to.'], ['Can I send an Easter message on WhatsApp?', 'Yes. Short messages and card images are easy to share on WhatsApp, Instagram or by text.']], related: ['christmas', 'ramadan', 'valentines-day'] },
  { slug: 'halloween', name: 'Halloween', occasion: 'halloween', date: '31 October',
    title: 'Halloween Greeting Cards & Spooky Wishes | Festiva', description: 'Make a personalised Halloween greeting card and find fun, spooky-sweet Halloween wishes and messages to send to friends and family.',
    h1: 'Halloween greeting cards and spooky wishes',
    intro: ['Halloween is all about play, imagination and good company. Festiva lets you make a personalised Halloween card with a funny or friendly tone, then share it as an image or a link.', 'Pick a Halloween wish below, add a joke or a costume reference, and send it to someone who loves a good fright. Festiva’s Daily Reflection also shares a playful Halloween thought through October.'],
    ideas: ['Use humour: puns and costume jokes work well.', 'Mention a shared memory, such as a costume or a party.', 'For children, keep it light and friendly.', 'Pair the card with a treat or an invitation.'],
    faqs: [['When is Halloween?', 'Halloween is on 31 October every year.'], ['What can I write in a Halloween card?', 'A short, playful message works best: a greeting, a joke or a costume reference, and a wish for a fun night.'], ['Can I make a Halloween card for kids?', 'Yes. Choose the friendly or funny tone in the Festiva greeting maker for a light, child-friendly message.']], related: ['christmas', 'new-year', 'valentines-day'] }]
import { WISHES } from './wishes.js'
FESTIVALS.forEach(f => { f.wishes = WISHES[f.slug] }) // categorised wishes live in wishes.js
export const festival = slug => FESTIVALS.find(f => f.slug === slug)

// ---- other public pages ----------------------------------------------------------------------------------------------
export const PAGES = {
  '/': { title: 'Festiva: Festive Greeting Cards & Daily Reflections', description: 'Make personalised greeting cards for Christmas, New Year, Valentine’s Day, Ramadan and Halloween, and read a new daily reflection every day.', h1: 'Celebrate every moment with Festiva' },
  '/daily': { title: 'Daily Reflection & Quote for Today | Festiva', description: 'Read today’s daily reflection and quote, take the daily challenge, and browse recent reflections. Download the card or share it with a friend.', h1: 'Daily Reflection' },
  '/create': { title: 'Create a Personalised Greeting Card Online | Festiva', description: 'Make a personalised greeting card in a minute. Add names, choose a tone and a design, then download the card or share a link.', h1: 'Create a greeting card' },
  '/festivals': { title: 'Festive Greeting Cards, Wishes & Messages | Festiva', description: 'Greeting cards and wishes for Christmas, New Year, Valentine’s Day, Ramadan, Eid, Easter and Halloween. Pick a celebration and start.', h1: 'Greeting cards and wishes for every celebration' },
  '/feedback': { title: 'Send Feedback | Festiva', description: 'Tell us what you like about Festiva and what could be better. Rate your experience in a minute. No account needed.', h1: 'Feedback' },
  '/contact': { title: 'Contact Festiva', description: 'Questions, bug reports or ideas for Festiva? Find out how to get in touch.', h1: 'Contact' },
  '/privacy': { title: 'Privacy Policy | Festiva', description: 'How Festiva handles your data: greeting links, anonymous visit statistics, feedback and saved items, explained in plain language.', h1: 'Privacy Policy' },
  '/about': { title: `About Festiva | Created by ${OWNER.name}`, description: `Festiva is a web app for personalised greeting cards, daily reflections and seasonal celebrations, created by ${OWNER.name}.`, h1: 'About Festiva' } }
for (const f of FESTIVALS) PAGES['/' + f.slug] = { title: f.title, description: f.description, h1: f.h1 }
export const PUBLIC_PATHS = Object.keys(PAGES)

// Pages that must never be indexed: they hold personal names and messages, or are just personal shortcuts.
const PRIVATE = [/^\/saved$/, /^\/greeting(\/|$)/, /^\/g\//, /^\/c\//, /^\/r\//, /^\/card$/, /^\/quote$/]
export const norm = p => { p = String(p || '/').split(/[?#]/)[0].replace(/\/+$/, ''); return p || '/' }
export const abs = p => SITE_URL + (norm(p) === '/' ? '/' : norm(p))

// ---- structured data (JSON-LD) ---------------------------------------------------------------------------------------
const person = () => ({ '@type': 'Person', name: OWNER.name, ...(OWNER.url ? { url: OWNER.url, sameAs: [OWNER.url] } : {}) })
const orgId = `${SITE_URL}/#organization`, siteId = `${SITE_URL}/#website`
function graph(path) {
  const p = norm(path), page = PAGES[p], url = abs(p), g = []
  if (p === '/') g.push({ '@type': 'Organization', '@id': orgId, name: BRAND, url: abs('/'), logo: `${SITE_URL}/favicon.png`, founder: person() },
    { '@type': 'WebSite', '@id': siteId, url: abs('/'), name: BRAND, description: page.description, inLanguage: 'en', publisher: { '@id': orgId } },
    { '@type': 'WebApplication', name: BRAND, url: abs('/'), description: page.description, applicationCategory: 'LifestyleApplication', operatingSystem: 'Any (web browser)', creator: person() })
  g.push({ '@type': p === '/about' ? 'AboutPage' : 'WebPage', '@id': url + '#webpage', url, name: page.title, description: page.description, inLanguage: 'en', isPartOf: { '@id': siteId }, ...(p === '/about' ? { about: { '@id': orgId } } : {}) })
  if (p !== '/') { const crumbs = [['Home', abs('/')], ...(festival(p.slice(1)) ? [['Celebrations', abs('/festivals')]] : []), [festival(p.slice(1))?.name || page.h1, url]]
    g.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }) }
  if (p === '/about') g.push({ '@type': 'Organization', '@id': orgId, name: BRAND, url: abs('/'), founder: person() })
  const f = festival(p.slice(1)); if (f) g.push({ '@type': 'FAQPage', mainEntity: f.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
  return { '@context': 'https://schema.org', '@graph': g }
}
// Everything a page needs in <head>. `title` is empty for private pages so the app leaves server-provided share tags alone.
export function metaFor(path) {
  const p = norm(path), page = PAGES[p]
  if (page) return { path: p, url: abs(p), noindex: false, ...page, jsonLd: graph(p) }
  if (PRIVATE.some(r => r.test(p))) return { path: p, noindex: true, title: p === '/saved' ? `Saved | ${BRAND}` : '', description: '' }
  return { path: p, noindex: true, title: `Page not found | ${BRAND}`, description: '' } // unknown address: do not index
}
