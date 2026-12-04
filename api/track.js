import { limited, record } from './_lib.js'
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  if (limited(req, 120)) return res.status(429).end()
  const b = req.body || {}
  // Server-side-recorded events are not accepted from the client (prevents inflating them)
  if (['greeting_created', 'greeting_opened'].includes(b.name)) return res.status(400).end()
  await record(b.vid, b.name, b.page, b.ref)
  res.status(204).end()
}
