import { nyYear } from './season.js'
import { MESSAGES } from '../data/cardMessages.js'
// ---- VERSION 1 (original generic wording): kept ONLY so greeting links created before the curated library still show the exact text they always did.
const OPEN = () => ({ christmas: 'Merry Christmas', newyear: `Happy New Year ${nyYear()}`, both: 'Merry Christmas and a Happy New Year', valentine: 'Happy Valentine’s Day', halloween: 'Happy Halloween', ramadan: 'Ramadan Kareem', everyday: 'Thinking of you' })
const BODY = {
  heartfelt: ['Thank you for the warmth you bring into my life. May this season fill your home with peace, love and all the little joys that matter most.', 'You make the world feel kinder just by being in it. Wishing you a season wrapped in love, laughter and quiet happiness.', 'My heart is full of gratitude for you. May every day ahead bring you comfort, joy and the people you treasure.'],
  friendly: ['Hope your days are full of good food, great company and plenty of laughter. Can\'t wait to catch up soon!', 'Sending you a big hug and a lot of good vibes. Let\'s make time to celebrate properly soon!', 'Another season, another reason to say you are one of the best people I know. Enjoy every bit of it!'],
  romantic: ['Every moment with you feels like a celebration. Here\'s to more love, more memories and many more seasons together.', 'You are my favourite person in every season. Thank you for being my home, my joy and my forever.', 'With you, even ordinary days feel magical. I love you more than words can wrap up.'],
  funny: ['May your plates be full, your phone battery last, and your relatives ask only easy questions!', 'Wishing you endless snacks, zero drama and just enough energy to enjoy it all. You\'re welcome!', 'Warning: this card contains extreme levels of good wishes. Side effects include smiling for no reason.'],
  professional: ['Wishing you and your family a restful time and continued success. Thank you for your support.', 'It has been a pleasure working with you. I wish you and your team peace, rest and a great season ahead.', 'Thank you for your trust and partnership. May the days ahead bring you good health and success.'] }
export const TEMPLATES = { 'elegant-christmas': ['Elegant Christmas', ['christmas']], 'christmas-celebration': ['Christmas Celebration', ['christmas', 'both']], 'minimal-christmas': ['Minimal Christmas', ['christmas']],
  'elegant-newyear': ['Elegant New Year', ['newyear']], 'celebration-newyear': ['New Year Celebration', ['newyear', 'both']], 'valentine-love': ['Valentine Love', ['valentine']],
  'halloween-night': ['Halloween Night', ['halloween']], 'ramadan-kareem': ['Ramadan Kareem', ['ramadan']], 'everyday-stars': ['Starry Night', ['everyday']],
  'eid-mubarak': ['Eid Mubarak', ['eid']], 'eid-gold': ['Eid Celebration', ['eid']], 'easter-spring': ['Easter Spring', ['easter']], 'easter-pastel': ['Easter Pastel', ['easter']] }
export const templatesFor = o => Object.entries(TEMPLATES).filter(([, v]) => v[1].includes(o))
const composeV1 = (occasion, tone, extra, v = 0) => `${OPEN()[occasion]}!\n${BODY[tone][v % BODY[tone].length]}${extra ? '\n' + extra : ''}`

// ---- VERSION 2: the curated library (src/data/cardMessages.js). "both" (Christmas & New Year) draws on both collections.
export const messagesFor = (occasion, tone) => occasion === 'both' ? [...MESSAGES.christmas[tone], ...MESSAGES.newyear[tone]] : (MESSAGES[occasion] || MESSAGES.everyday)[tone] || MESSAGES.everyday.heartfelt
export const compose = (occasion, tone, extra, v = 0, ver = 2) => {
  if (ver === 1) return composeV1(occasion, tone, extra, v)
  const m = messagesFor(occasion, tone); return `${m[v % m.length]}${extra ? '\n' + extra : ''}`
}
// Shuffle: walks through a shuffled round of the occasion+tone collection before any message comes back, and never shows the one already on screen.
// Kept in memory for the browser session, so there is no limit on how many times someone can shuffle.
const decks = {}
export function nextVariant(occasion, tone, current = -1) {
  const n = messagesFor(occasion, tone).length, k = `${occasion}|${tone}`
  const refill = () => { const o = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]] } return (decks[k] = { o, n }) }
  let d = decks[k]; if (!d || d.n !== n || !d.o.length) d = refill()
  let v = d.o.shift()
  if (v === current && n > 1) { if (!d.o.length) d = refill(); const w = d.o.shift(); d.o.push(v); v = w; if (v === current) v = (v + 1) % n } // skip the message already showing
  return v
}
