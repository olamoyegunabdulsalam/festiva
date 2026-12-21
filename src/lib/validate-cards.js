// Quality gate for the greeting-card message library. Run with: npm run test:cards
import { MESSAGES } from '../data/cardMessages.js'
import { norm, toks, sim } from './text.js'
const TONES = ['heartfelt', 'friendly', 'romantic', 'funny', 'professional'], OCCASIONS = ['christmas', 'newyear', 'valentine', 'ramadan', 'eid', 'easter', 'halloween', 'everyday']
// words that show a message belongs to its occasion
const OWN = { christmas: /christmas|santa|festive|tree\b/i, newyear: /new year|year|midnight|january/i, valentine: /valentine|lov(e|ing)|heart|romantic|darling|sweetheart/i, ramadan: /ramadan|iftar|suhoor|fast|blessed month|month/i,
  eid: /\beid|eidi|biryani|celebrat|blessed day/i, easter: /easter|egg|spring|chocolate|hop|renewal|new beginning/i, halloween: /halloween|spooky|spooktacular|pumpkin|costume|boo\b|ghost|candy|trick|haunt|enchant|spell/i, everyday: /.*/ }
// words that must NOT appear in another celebration's messages
const FOREIGN = { christmas: /ramadan|eid\b|easter|halloween|valentine/i, newyear: /christmas|ramadan|eid\b|easter|halloween|valentine/i, valentine: /christmas|ramadan|eid\b|easter|halloween|new year/i, ramadan: /christmas|easter|halloween|valentine|new year|eid mubarak/i,
  eid: /christmas|ramadan|easter|halloween|valentine|new year/i, easter: /christmas|ramadan|eid\b|halloween|valentine|new year/i, halloween: /christmas|ramadan|eid\b|easter|valentine|new year/i, everyday: /christmas|ramadan|eid\b|easter|halloween|valentine|new year/i }
export function lintCards(wishTexts = []) {
  const errors = [], all = [], seen = new Map()
  for (const o of OCCASIONS) { if (!MESSAGES[o]) { errors.push(`${o}: missing occasion`); continue }
    let withKey = 0, total = 0
    for (const t of TONES) { const list = MESSAGES[o][t]; if (!list || list.length < 5) { errors.push(`${o}/${t}: needs at least 5 messages (has ${list?.length || 0})`); continue }
      list.forEach((m, i) => { const id = `${o}/${t}#${i + 1}`; total++; if (OWN[o].test(m)) withKey++; all.push({ id, o, t, m })
        if (m.length < 40 || m.length > 170) errors.push(`${id}: length ${m.length} (allowed 40-170)`)
        if (FOREIGN[o].test(m)) errors.push(`${id}: mentions another celebration`)
        if (!/[.!?]$/.test(m)) errors.push(`${id}: no end punctuation`)
        if (/\s{2,}|\s[,.!?]/.test(m)) errors.push(`${id}: spacing`)
        if (/\b(\w+)\s+\1\b/i.test(m)) errors.push(`${id}: repeated word`)
        if (/^(dear\b|with love|yours\b)/i.test(m)) errors.push(`${id}: the card already adds the salutation and sign-off`)
        const n = norm(m); if (seen.has(n)) errors.push(`${id}: exact duplicate of ${seen.get(n)}`); seen.set(n, id) }) }
    if (o !== 'everyday' && withKey / total < 0.8) errors.push(`${o}: only ${Math.round(withKey / total * 100)}% of messages clearly belong to the occasion: ${all.filter(x => x.o === o && !OWN[o].test(x.m)).map(x => x.id).join(', ')}`) }
  const T = all.map(x => toks(x.m))
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const s = sim(T[i], T[j]); if (s >= 0.6) errors.push(`${all[i].id} ~ ${all[j].id}: ${Math.round(s * 100)}% alike`) }
  // the card maker and the Wishes pages are different products: their texts must not be the same
  const W = wishTexts.map(w => [w, toks(w)]).filter(([, t]) => t.size >= 6); // very short wishes ("Happy Halloween!") cannot be copies of a full message
  for (const x of all) for (const w of wishTexts) if (norm(w) === norm(x.m)) errors.push(`${x.id}: identical to a Wishes-page message`)
  for (const x of all) for (const [w, wt] of W) { if (norm(w) === norm(x.m)) errors.push(`${x.id}: identical to a Wishes-page message`); else if (sim(toks(x.m), wt) >= 0.6) errors.push(`${x.id}: ${Math.round(sim(toks(x.m), wt) * 100)}% like a Wishes-page message "${w.slice(0, 40)}"`) }
  return { errors, count: all.length, all }
}
