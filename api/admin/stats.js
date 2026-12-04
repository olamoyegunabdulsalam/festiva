import { sql, isAdmin } from '../_lib.js'
export default async function handler(req, res) {
  if (!isAdmin(req)) return res.status(401).json({ error: 'Unauthorized' })
  const iso = /^\d{4}-\d{2}-\d{2}$/
  const to = iso.test(req.query.to) ? req.query.to : new Date().toISOString().slice(0, 10)
  const from = iso.test(req.query.from) ? req.query.from : new Date(Date.now() - 29 * 864e5).toISOString().slice(0, 10)
  const gran = ['day', 'week', 'month'].includes(req.query.gran) ? req.query.gran : 'day'
  try {
    const [[t], series, pages, templates, occasions, feats, recent] = await Promise.all([
      sql`SELECT count(DISTINCT visitor_id)::int visitors, count(*) FILTER (WHERE event_name='page_view')::int pageviews,
        count(*) FILTER (WHERE event_name='greeting_created')::int created, count(*) FILTER (WHERE event_name='greeting_downloaded')::int downloaded,
        count(*) FILTER (WHERE event_name='greeting_link_shared')::int shared, count(*) FILTER (WHERE event_name='greeting_opened')::int opens,
        count(DISTINCT visitor_id) FILTER (WHERE visitor_id IN (SELECT visitor_id FROM analytics_events GROUP BY 1 HAVING min(created_at) >= ${from}::date))::int new_visitors
        FROM analytics_events WHERE created_at >= ${from}::date AND created_at < ${to}::date + 1`,
      sql`SELECT date_trunc(${gran}, created_at AT TIME ZONE 'Africa/Lagos')::date d, count(DISTINCT visitor_id)::int visitors, count(*) FILTER (WHERE event_name='page_view')::int pageviews
        FROM analytics_events WHERE created_at >= ${from}::date AND created_at < ${to}::date + 1 GROUP BY 1 ORDER BY 1`,
      sql`SELECT page, count(*)::int n FROM analytics_events WHERE event_name='page_view' AND created_at >= ${from}::date AND created_at < ${to}::date + 1 GROUP BY 1 ORDER BY 2 DESC LIMIT 10`,
      sql`SELECT split_part(ref_id,'|',1) k, count(*)::int n FROM analytics_events WHERE event_name='greeting_created' AND created_at >= ${from}::date AND created_at < ${to}::date + 1 GROUP BY 1 ORDER BY 2 DESC`,
      sql`SELECT split_part(ref_id,'|',2) k, count(*)::int n FROM analytics_events WHERE event_name='greeting_created' AND created_at >= ${from}::date AND created_at < ${to}::date + 1 GROUP BY 1 ORDER BY 2 DESC`,
      sql`SELECT event_name k, count(*)::int n FROM analytics_events WHERE event_name <> 'page_view' AND created_at >= ${from}::date AND created_at < ${to}::date + 1 GROUP BY 1 ORDER BY 2 DESC`,
      sql`SELECT event_name, page, created_at FROM analytics_events ORDER BY created_at DESC LIMIT 15`])
    res.setHeader('Cache-Control', 'no-store')
    res.json({ from, to, gran, totals: { ...t, returning: t.visitors - t.new_visitors }, series, pages, templates, occasions, feats, recent })
  } catch { res.status(503).json({ error: 'Stats unavailable' }) }
}
