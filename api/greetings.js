import crypto from 'crypto'
import { sql, limited, dbLimited, record, VID } from './_lib.js'
import { OCC, TONE as TONES, TPL } from '../src/lib/codec.js' // one list for the site and the API, so a new occasion or template is accepted everywhere
const clean = (s, n) => String(s ?? '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n)
export default async function handler(req, res) {
  if (req.method === 'POST' ? await dbLimited(req, 'greetings', 40, 600) : limited(req, 60)) return res.status(429).json({ error: 'Too many requests' })
  const vid = req.headers['x-vid']
  try {
    if (req.method === 'POST') {
      const b = req.body || {}
      const g = { recipient: clean(b.recipient, 40), sender: clean(b.sender, 40), message: clean(b.message, 600) }
      if (!g.recipient || !g.sender || !g.message || !OCC.includes(b.occasion) || !TONES.includes(b.tone) || !TPL.includes(b.template))
        return res.status(400).json({ error: 'Invalid greeting' })
      const slug = crypto.randomBytes(6).toString('base64url').replace(/[-_]/g, 'x').slice(0, 8)
      await sql`INSERT INTO greetings(slug,recipient_name,sender_name,occasion,tone,message,template_id,expires_at)
        VALUES(${slug},${g.recipient},${g.sender},${b.occasion},${b.tone},${g.message},${b.template},now()+interval '1 year')`
      if (Math.random() < 0.02) sql`DELETE FROM greetings WHERE expires_at IS NOT NULL AND expires_at<now()`.catch(() => {}) // expired greetings are already unreachable: remove them
      await record(vid, 'greeting_created', '/create', b.template + '|' + b.occasion) // only after successful save
      return res.status(201).json({ slug })
    }
    const slug = String(req.query.slug || '')
    if (!/^[A-Za-z0-9]{8}$/.test(slug)) return res.status(404).json({ error: 'Not found' })
    const [r] = await sql`SELECT recipient_name,sender_name,occasion,message,template_id FROM greetings WHERE slug=${slug} AND (expires_at IS NULL OR expires_at>now())`
    if (!r) return res.status(404).json({ error: 'Not found' })
    await record(vid, 'greeting_opened', '/greeting', slug)
    res.json(r)
  } catch { res.status(503).json({ error: 'Please try again shortly' }) }
}
