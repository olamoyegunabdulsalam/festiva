// ADD A FESTIVAL = add one entry. from/to = MM-DD window when the site wears this theme; on = MM-DD of the day itself (countdown target, year is automatic).
// Ramadan/Eid follow the moon: update its from/to/on each year.
export const SEASONS = [
  { key: 'christmas', from: '12-01', to: '12-25', on: '12-25', label: 'Christmas', occ: 'Merry Christmas', occasion: 'christmas',
    hero: { title: 'Make This Season More Meaningful.', sub: 'Celebrate love, share thoughtful messages and create beautiful memories with the people who matter.', cta: 'Create a Greeting' },
    done: 'Merry Christmas! Today is the day.', particles: { kind: 'snow' }, templates: ['elegant-christmas', 'christmas-celebration', 'minimal-christmas'] },
  { key: 'newyear', from: '12-26', to: '01-07', on: '01-01', label: 'New Year', occ: 'Happy New Year', occasion: 'newyear',
    hero: { title: 'Hello, {Y}!', sub: 'A new chapter. New possibilities. New memories waiting to be made.', cta: 'Send New Year Wishes' },
    done: 'Happy New Year {Y}!', particles: { kind: 'party' }, templates: ['elegant-newyear', 'celebration-newyear'] },
  { key: 'valentine', from: '02-01', to: '02-14', on: '02-14', label: 'Valentine', occ: 'Happy Valentine’s Day', occasion: 'valentine',
    hero: { title: 'Say it with love.', sub: 'Make someone blush with a card that feels as warm as the way you feel about them.', cta: 'Send Some Love' },
    done: 'Happy Valentine’s Day!', particles: { kind: 'hearts' }, templates: ['valentine-love'] },
  { key: 'ramadan', from: '02-15', to: '03-09', on: '03-10', label: 'Eid', occ: 'Ramadan Kareem', occasion: 'ramadan',
    hero: { title: 'Ramadan Kareem.', sub: 'A month of patience, gratitude and giving. Share a warm wish with the people you hold dear.', cta: 'Send a Ramadan Wish' },
    done: 'Eid Mubarak!', particles: { kind: 'gold' }, templates: ['ramadan-kareem'] },
  { key: 'halloween', from: '10-15', to: '10-31', on: '10-31', label: 'Halloween', occ: 'Happy Halloween', occasion: 'halloween',
    hero: { title: 'Tricks, treats and good company.', sub: 'Send a spooky-sweet card to someone who loves a good fright.', cta: 'Send a Spooky Card' },
    done: 'Happy Halloween! Tonight’s the night.', particles: { kind: 'gold' }, templates: ['halloween-night'] }]
export const AFTER = { key: 'after', label: 'Festiva', occ: 'Thinking of you', occasion: 'everyday', hero: { title: 'Celebrate every moment.', sub: 'Daily words of inspiration and cards for the people you care about, any day of the year.', cta: 'Create a Greeting' },
  particles: { kind: 'gold' }, templates: ['everyday-stars'] }
export const lagosNow = (d = new Date()) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(d).map(x => [x.type, x.value]))
  return { iso: `${p.year}-${p.month}-${p.day}`, md: `${p.month}-${p.day}`, y: +p.year }
}
const inWin = (s, md) => s.from <= s.to ? md >= s.from && md <= s.to : md >= s.from || md <= s.to
export const seasonFor = md => SEASONS.find(s => inWin(s, md)) || AFTER
export const nyYear = () => { const n = lagosNow(); return n.y + (n.md >= '06-01' ? 1 : 0) }
const targetOf = s => { if (!s.on) return; const y = lagosNow().y; for (const yy of [y, y + 1]) { const t = `${yy}-${s.on}T00:00:00+01:00`; if (Date.parse(t) + 864e5 > Date.now()) return t } }
export function activeSeason(d = new Date()) {
  const dev = import.meta.env.DEV && new URLSearchParams(location.search).get('theme') // dev preview: ?theme=christmas|newyear|valentine|ramadan|halloween|after
  const { md } = lagosNow(d), s = (dev && [...SEASONS, AFTER].find(x => x.key === dev)) || seasonFor(md), Y = nyYear()
  // Late December: New Year theme with a lighter Christmas touch (snow + a few Christmas icons, Christmas wishes still offered)
  return { ...s, target: targetOf(s), mix: s.key === 'newyear' && (dev ? true : md >= '12-26') ? 'christmas' : null,
    hero: { ...s.hero, title: s.hero.title.replace('{Y}', Y) }, done: s.done?.replace('{Y}', Y) }
}
export const occasions = s => [[s.occasion, s.occ], ...(s.mix ? [['both', 'Christmas & New Year wishes']] : [])]
