// Show what the site will display on any date:  node scripts/show.js 2027-02-14 2027-03-10 2027-10-28
// Prints the website theme (season.js), which reflection library the date uses, the reflection, and a link to open it locally.
import { reflectionFor } from '../src/data/content.js'
import { seasonForIso } from '../src/lib/season.js'
import { contentKeyOf } from '../src/lib/engine.js'
import { quoteCode } from '../src/lib/codec.js'
const dates = process.argv.slice(2)
if (!dates.length) { console.log('Usage: node scripts/show.js 2027-02-14 [more dates...]'); process.exit(0) }
for (const d of dates) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) { console.log(`${d}: use the format YYYY-MM-DD\n`); continue }
  const x = reflectionFor(d)
  console.log(`${d}\n  website theme : ${seasonForIso(d).key}\n  reflection set: ${contentKeyOf(d)}\n  theme         : ${x.c}\n  quote         : ${x.q}\n  reflection    : ${x.r}\n  open locally  : http://localhost:5173/r/${quoteCode(d, 0)}\n`)
}
