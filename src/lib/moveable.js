// Celebrations whose dates move every year: Eid al-Fitr and Ramadan (Islamic calendar, Umm al-Qura) and Easter (Western church calendar).
// Pure functions, no dependencies. Used by season.js (website theme), engine.js (daily reflections) and scripts.
const DAY = 864e5
export const isoOf = t => new Date(t).toISOString().slice(0, 10)
export const dayNo = iso => Math.floor(Date.parse(iso) / DAY)
let HF
// { m: 1-12, d: 1-30 } in the Islamic calendar, or null where the browser/server cannot format it
export const hijri = iso => { try { HF ||= new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', { month: 'numeric', day: 'numeric', timeZone: 'UTC' }); const p = Object.fromEntries(HF.formatToParts(new Date(iso + 'T12:00:00Z')).map(x => [x.type, x.value])); const m = +p.month, d = +p.day; return m && d ? { m, d } : null } catch { return null } }
export const hasHijri = () => !!hijri('2026-03-20')
export const isRamadan = iso => hijri(iso)?.m === 9
export const isEid = iso => { const h = hijri(iso); return !!h && h.m === 10 && h.d <= 3 } // 1-3 Shawwal (Eid al-Fitr)
// first day of Shawwal on or after `iso` (the countdown target during Ramadan)
export const nextEid = iso => { for (let i = 0; i < 400; i++) { const x = isoOf(dayNo(iso) * DAY + i * DAY), h = hijri(x); if (h && h.m === 10 && h.d === 1) return x } return null }
export const easterOf = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114
  return isoOf(Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1)) }
// Palm Sunday to Easter Monday
export const isEasterWindow = iso => { const d = dayNo(iso), e = dayNo(easterOf(+iso.slice(0, 4))); return d >= e - 7 && d <= e + 1 }
// the Easter Sunday that is still ahead (or today)
export const nextEaster = iso => { const y = +iso.slice(0, 4), e = easterOf(y); return dayNo(iso) <= dayNo(e) + 1 ? e : easterOf(y + 1) }
