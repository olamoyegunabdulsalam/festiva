import { sql, isAdmin } from '../_lib.js'

const lagosToday = () => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date())

export default async function handler(req, res) {
  if (!isAdmin(req)) return res.status(401).json({ error: 'Unauthorized' })
  const iso = /^\d{4}-\d{2}-\d{2}$/
  const to = iso.test(req.query.to) ? req.query.to : lagosToday()
  const from = iso.test(req.query.from) ? req.query.from : to
  const gran = ['day', 'week', 'month'].includes(req.query.gran) ? req.query.gran : 'day'
  // Lagos is UTC+1 year-round; use explicit instants so the selected dates are interpreted in local time.
  const start = new Date(`${from}T00:00:00+01:00`)
  const end = new Date(new Date(`${to}T00:00:00+01:00`).getTime() + 86400000)

  try {
    const [totals, series, pages, sources, templates, occasions, actions, recent, feedback, feedbackByFeature, recentFeedback] = await Promise.all([
      sql`SELECT
        count(DISTINCT visitor_id)::int visitors,
        count(*) FILTER (WHERE event_name='page_view')::int pageviews,
        count(*) FILTER (WHERE event_name='greeting_started')::int greeting_starts,
        count(*) FILTER (WHERE event_name='greeting_previewed')::int previews,
        count(*) FILTER (WHERE event_name='greeting_created')::int created,
        count(*) FILTER (WHERE event_name='greeting_downloaded')::int downloaded,
        count(*) FILTER (WHERE event_name='greeting_link_shared')::int shared,
        count(*) FILTER (WHERE event_name='greeting_opened')::int opens,
        count(DISTINCT visitor_id) FILTER (WHERE visitor_id IN (
          SELECT visitor_id FROM analytics_events GROUP BY visitor_id
          HAVING min(created_at) >= ${start} AND min(created_at) < ${end}
        ))::int new_visitors
        FROM analytics_events WHERE created_at >= ${start} AND created_at < ${end}`,
      sql`SELECT date_trunc(${gran}, created_at AT TIME ZONE 'Africa/Lagos')::date d,
        count(DISTINCT visitor_id)::int visitors,
        count(*) FILTER (WHERE event_name='page_view')::int pageviews
        FROM analytics_events WHERE created_at >= ${start} AND created_at < ${end}
        GROUP BY 1 ORDER BY 1`,
      sql`SELECT page k, count(*)::int n FROM analytics_events
        WHERE event_name='page_view' AND created_at >= ${start} AND created_at < ${end}
        GROUP BY page ORDER BY n DESC LIMIT 8`,
      sql`SELECT coalesce(ref_id, 'Direct / unknown') k, count(*)::int n FROM analytics_events
        WHERE event_name='page_view' AND created_at >= ${start} AND created_at < ${end}
        GROUP BY ref_id ORDER BY n DESC LIMIT 8`,
      sql`SELECT split_part(ref_id,'|',1) k, count(*)::int n FROM analytics_events
        WHERE event_name='greeting_created' AND created_at >= ${start} AND created_at < ${end}
        GROUP BY 1 ORDER BY n DESC LIMIT 8`,
      sql`SELECT split_part(ref_id,'|',2) k, count(*)::int n FROM analytics_events
        WHERE event_name='greeting_created' AND created_at >= ${start} AND created_at < ${end}
        GROUP BY 1 ORDER BY n DESC LIMIT 8`,
      sql`SELECT event_name k, count(*)::int n FROM analytics_events
        WHERE event_name NOT IN ('page_view') AND created_at >= ${start} AND created_at < ${end}
        GROUP BY event_name ORDER BY n DESC`,
      sql`SELECT event_name, page, created_at FROM analytics_events
        WHERE created_at >= ${start} AND created_at < ${end}
        ORDER BY created_at DESC LIMIT 20`,
      sql`SELECT count(*)::int total,
        coalesce(round(avg(rating)::numeric, 1), 0)::float average_rating,
        count(*) FILTER (WHERE rating >= 4)::int positive
        FROM feedback WHERE created_at >= ${start} AND created_at < ${end}`,
      sql`SELECT feature k, count(*)::int n FROM feedback
        WHERE created_at >= ${start} AND created_at < ${end}
        GROUP BY feature ORDER BY n DESC`,
      sql`SELECT id, rating, feature, liked, improve, email, created_at FROM feedback
        WHERE created_at >= ${start} AND created_at < ${end}
        ORDER BY created_at DESC LIMIT 30`
    ])

    res.setHeader('Cache-Control', 'no-store')
    res.json({ from, to, gran, totals: { ...totals, returning: Math.max(0, totals.visitors - totals.new_visitors) }, series, pages, sources, templates, occasions, actions, recent, feedback, feedbackByFeature, recentFeedback })
  } catch (error) {
    console.error('Festiva admin stats unavailable:', error?.message || 'Unknown error')
    res.status(503).json({ error: 'Stats unavailable' })
  }
}
