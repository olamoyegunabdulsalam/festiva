import { sql, dbLimited } from './_lib.js'
import { validateFeedback } from './_validate.js'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xjyrjkoj'

export const makeHandler = ({ sql, dbLimited, notify = fetch }) => async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const b = req.body || {}
  if (b.website) return res.status(201).json({ ok: true }) // honeypot: silently discard bots
  if (Number(b.t) < 2000) return res.status(400).json({ error: 'That was very quick. Please try again.' })
  if (await dbLimited(req, 'feedback', 5, 3600)) return res.status(429).json({ error: 'You have sent several messages already. Please try again in a while.' })
  const v = validateFeedback(b)
  if (!v.ok) return res.status(400).json({ error: v.error })

  const f = v.value
  try {
    // The database remains the source of truth. Never lose a submission because email is unavailable.
    await sql`INSERT INTO feedback(rating,feature,liked,improve,email) VALUES(${f.rating},${f.feature},${f.liked},${f.improve},${f.email})`
  } catch {
    return res.status(503).json({ error: 'We could not save your feedback right now. Please try again in a moment.' })
  }

  // Email notification is best-effort: a Formspree outage must not undo saved feedback.
  try {
    const notice = await notify(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `New Festiva feedback · ${f.rating}/5`,
        ...(f.email ? { _replyto: f.email } : {}),
        rating: `${f.rating}/5`,
        feature: f.feature,
        liked: f.liked || 'Not provided',
        improve: f.improve || 'Not provided',
        email: f.email || 'Not provided',
        submitted_at: new Date().toISOString()
      }),
      signal: AbortSignal.timeout(5000)
    })
    if (!notice.ok) console.error('Festiva Formspree notification failed:', notice.status)
  } catch (error) {
    console.error('Festiva Formspree notification could not be sent:', error?.message || 'Unknown error')
  }

  return res.status(201).json({ ok: true })
}

export default makeHandler({ sql, dbLimited })
