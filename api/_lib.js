import { neon } from '@neondatabase/serverless'
import crypto from 'crypto'
export const sql = neon(process.env.DATABASE_URL)
const hits = new Map()
export function limited(req, max = 60, windowMs = 60000) {
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0] || 'x', now = Date.now()
  const k = ip + req.url.split('?')[0], a = (hits.get(k) || []).filter(t => now - t < windowMs)
  a.push(now); hits.set(k, a); if (hits.size > 5000) hits.clear()
  return a.length > max
}
export const VID = /^[a-z0-9-]{16,64}$/i
export const EVENTS = new Set(['page_view','greeting_created','greeting_downloaded','greeting_link_shared','greeting_opened','reflection_saved','reflection_copied','reflection_shared','reflection_downloaded','challenge_completed'])
export async function record(visitor, name, page, ref) {
  try { if (VID.test(visitor || '') && EVENTS.has(name))
    await sql`INSERT INTO analytics_events(visitor_id,event_name,page,ref_id) VALUES(${visitor},${name},${(page||'').slice(0,80)},${ref ? String(ref).slice(0,60) : null})` } catch {}
}
const sign = v => crypto.createHmac('sha256', process.env.ADMIN_SECRET || '').update(v).digest('hex')
export const makeToken = () => { const e = Date.now() + 12*3600e3; return `${e}.${sign(String(e))}` }
export function isAdmin(req) {
  const m = /(?:^|;\s*)fa=([^;]+)/.exec(req.headers.cookie || ''); if (!m || !process.env.ADMIN_SECRET) return false
  const [e, s] = m[1].split('.'); if (!e || !s || +e < Date.now()) return false
  const good = Buffer.from(sign(e)), got = Buffer.from(s); return good.length === got.length && crypto.timingSafeEqual(good, got)
}
export const safeEq = (a, b) => { const x = Buffer.from(sign(a)), y = Buffer.from(sign(b)); return crypto.timingSafeEqual(x, y) }
