import { limited, makeToken, safeEq } from '../_lib.js'
export default function handler(req, res) {
  if (req.method !== 'POST' || limited(req, 8, 600000)) return res.status(429).json({ error: 'Try later' })
  const pw = process.env.ADMIN_PASSWORD
  if (!pw || !process.env.ADMIN_SECRET || !safeEq(String((req.body || {}).password || ''), pw)) return res.status(401).json({ error: 'Invalid credentials' })
  res.setHeader('Set-Cookie', `fa=${makeToken()}; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=43200`)
  res.json({ ok: true })
}
