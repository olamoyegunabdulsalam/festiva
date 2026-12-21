import { isEid, isRamadan, hasHijri, isEasterWindow, nextEid, nextEaster } from './moveable.js'
// ADD A FESTIVAL = add one entry. from/to = MM-DD window when the site wears this theme; on = MM-DD of the day itself (countdown target, year is automatic).
// Ramadan/Eid follow the moon: update its from/to/on each year.
export const SEASONS = [
  { key: 'christmas', from: '12-01', to: '12-25', on: '12-25', label: 'Christmas', occ: 'Merry Christmas', occasion: 'christmas',
    hero: { title: 'Make This Season More Meaningful.', sub: 'Celebrate love, share thoughtful messages and create beautiful memories with the people who matter.', cta: 'Create a Greeting' },
    done: 'Merry Christmas! Today is the day.', particles: { kind: 'snow' }, templates: ['elegant-christmas', 'christmas-celebration', 'minimal-christmas'] },
  { key: 'newyear', from: '12-26', to: '01-07', on: '01-01', label: 'New Year', occ: 'Happy New Year', occasion: 'newyear',
    hero: { title: 'Hello, {Y}!', sub: 'A new chapter. New possibilities. New memories waiting to be made.', cta: 'Create a Greeting' },
    done: 'Happy New Year {Y}!', particles: { kind: 'party' }, templates: ['elegant-newyear', 'celebration-newyear'] },
  { key: 'valentine', from: '02-01', to: '02-14', on: '02-14', label: 'Valentine', occ: 'Happy Valentine’s Day', occasion: 'valentine',
    hero: { title: 'Say it with love.', sub: 'Make someone blush with a card that feels as warm as the way you feel about them.', cta: 'Create a Greeting' },
    done: 'Happy Valentine’s Day!', particles: { kind: 'hearts' }, templates: ['valentine-love'] },
  { key: 'ramadan', from: '02-15', to: '03-09', on: '03-10', label: 'Eid', occ: 'Ramadan Kareem', occasion: 'ramadan',
    hero: { title: 'Ramadan Kareem.', sub: 'A month of patience, gratitude and giving. Share a warm wish with the people you hold dear.', cta: 'Create a Greeting' },
    done: 'Eid Mubarak!', particles: { kind: 'gold' }, templates: ['ramadan-kareem'] },
  { key: 'halloween', from: '10-15', to: '10-31', on: '10-31', label: 'Halloween', occ: 'Happy Halloween', occasion: 'halloween',
    hero: { title: 'Tricks, treats and good company.', sub: 'Send a spooky-sweet card to someone who loves a good fright.', cta: 'Create a Greeting' },
    done: 'Happy Halloween! Tonight’s the night.', particles: { kind: 'gold' }, templates: ['halloween-night'] }]
// Moveable celebrations: found by calendar rules in moveable.js each year, so nothing needs updating by hand.
export const EID = { key: 'eid', label: 'Eid', occ: 'Eid Mubarak', occasion: 'eid',
  hero: { title: 'Eid Mubarak.', sub: 'A day for gratitude, family and sharing. Send a warm Eid wish to the people you hold dear.', cta: 'Create a Greeting' },
  done: 'Eid Mubarak! Today is the day.', particles: { kind: 'gold' }, templates: ['eid-mubarak', 'eid-gold'] }
export const EASTER = { key: 'easter', label: 'Easter', occ: 'Happy Easter', occasion: 'easter',
  hero: { title: 'Happy Easter.', sub: 'A season of renewal, hope and fresh starts. Share a message that brings someone joy.', cta: 'Create a Greeting' },
  done: 'Happy Easter! Today is the day.', particles: { kind: 'petals' }, templates: ['easter-spring', 'easter-pastel'] }
export const AFTER = { key: 'after', label: 'Festiva', occ: 'Thinking of you', occasion: 'everyday', hero: { title: 'Celebrate every moment.', sub: 'Daily words of inspiration and cards for the people you care about, any day of the year.', cta: 'Create a Greeting' },
  particles: { kind: 'gold' }, templates: ['everyday-stars'] }
export const lagosNow = (d = new Date()) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(d).map(x => [x.type, x.value]))
  return { iso: `${p.year}-${p.month}-${p.day}`, md: `${p.month}-${p.day}`, y: +p.year }
}
const inWin = (s, md) => s.from <= s.to ? md >= s.from && md <= s.to : md >= s.from || md <= s.to
export const seasonFor = md => SEASONS.find(s => inWin(s, md)) || AFTER
// Same as seasonFor but for a full date: adds Eid, Easter and a Ramadan that follows the real calendar. Eid and Easter win on their days,
// the fixed-date festivals (Christmas, New Year, Valentine, Halloween) win over Ramadan when they overlap.
const FIXED = SEASONS.filter(s => s.key !== 'ramadan'), RAMADAN = SEASONS.find(s => s.key === 'ramadan')
export const seasonForIso = iso => {
  if (isEid(iso)) return EID
  if (isEasterWindow(iso)) return EASTER
  const f = FIXED.find(s => inWin(s, iso.slice(5))); if (f) return f
  if (hasHijri() ? isRamadan(iso) : inWin(RAMADAN, iso.slice(5))) return RAMADAN
  return AFTER
}
export const nyYear = () => { const n = lagosNow(); return n.y + (n.md >= '06-01' ? 1 : 0) }
const targetOf = s => { if (!s.on) return; const y = lagosNow().y; for (const yy of [y, y + 1]) { const t = `${yy}-${s.on}T00:00:00+01:00`; if (Date.parse(t) + 864e5 > Date.now()) return t } }
export function activeSeason(d = new Date()) {
  const dev = import.meta.env.DEV && new URLSearchParams(location.search).get('theme') // dev preview: ?theme=christmas|newyear|valentine|ramadan|eid|easter|halloween|after
  const { md, iso } = lagosNow(d), s = (dev && [...SEASONS, EID, EASTER, AFTER].find(x => x.key === dev)) || seasonForIso(iso), Y = nyYear()
  const at = day => day && `${day}T00:00:00+01:00`, target = s.key === 'ramadan' && hasHijri() ? at(nextEid(iso)) : s.key === 'eid' ? at(isEid(iso) ? iso : nextEid(iso)) : s.key === 'easter' ? at(nextEaster(iso)) : targetOf(s)
  // Late December: New Year theme with a lighter Christmas touch (snow + a few Christmas icons, Christmas wishes still offered)
  return { ...s, target, mix: s.key === 'newyear' && (dev ? true : md >= '12-26') ? 'christmas' : null,
    hero: { ...s.hero, title: s.hero.title.replace('{Y}', Y) }, done: s.done?.replace('{Y}', Y) }
}
// every celebration the greeting maker supports, in display order
export const ALL_OCCASIONS = [...SEASONS.slice(0, 3), SEASONS[3], EID, EASTER, SEASONS[4], AFTER].map(s => [s.occasion, s.occ])
export const occasions = s => [[s.occasion, s.occ], ...(s.mix ? [['both', 'Christmas & New Year wishes']] : [])]
