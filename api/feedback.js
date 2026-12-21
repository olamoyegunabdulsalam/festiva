import { sql, dbLimited } from './_lib.js'
import { validateFeedback } from './_validate.js'
export const makeHandler = ({ sql, dbLimited }) => async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const b = req.body || {}
  if (b.website) return res.status(201).json({ ok: true }) // hidden honeypot field: only bots fill it, so they get a silent success and nothing is stored
  if (Number(b.t) < 2000) return res.status(400).json({ error: 'That was very quick. Please try again.' }) // submitted within 2 seconds of opening the form
  if (await dbLimited(req, 'feedback', 5, 3600)) return res.status(429).json({ error: 'You have sent several messages already. Please try again in a while.' })
  const v = validateFeedback(b); if (!v.ok) return res.status(400).json({ error: v.error })
  try {
    const f = v.value
    await sql`INSERT INTO feedback(rating,feature,liked,improve,email) VALUES(${f.rating},${f.feature},${f.liked},${f.improve},${f.email})`
    return res.status(201).json({ ok: true })
  } catch { return res.status(503).json({ error: 'We could not save your feedback right now. Please try again in a moment.' }) } // never reports success unless the row was saved
}
export default makeHandler({ sql, dbLimited })
