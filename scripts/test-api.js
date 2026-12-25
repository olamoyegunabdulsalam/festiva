process.env.DATABASE_URL = 'postgresql://u:p@localhost.invalid/db'
const { validateFeedback } = await import('../api/_validate.js')
const { makeHandler } = await import('../api/feedback.js')
let fail = 0; const ok = (c, m) => { console.log((c ? 'PASS  ' : 'FAIL  ') + m); if (!c) fail++ }
const good = { rating: 5, feature: 'wishes', liked: 'Lovely', improve: '', email: '', website: '', t: 9000 }
ok(validateFeedback(good).ok, 'valid feedback accepted')
ok(!validateFeedback({ ...good, rating: 0 }).ok && !validateFeedback({ ...good, rating: 6 }).ok && !validateFeedback({ ...good, rating: 'x' }).ok && !validateFeedback({ ...good, rating: 4.5 }).ok, 'rating must be a whole number from 1 to 5')
ok(!validateFeedback({ ...good, feature: 'hacking' }).ok, 'unknown feature rejected')
ok(!validateFeedback({ ...good, email: 'not-an-email' }).ok && validateFeedback({ ...good, email: 'A@B.com' }).value.email === 'a@b.com', 'email optional but validated and normalised')
ok(!validateFeedback({ ...good, liked: 'http://a.com http://b.com http://c.com' }).ok, 'link spam rejected')
ok(validateFeedback({ ...good, liked: '<script>x</script>'.padEnd(3000, 'a') }).value.liked.length <= 1000 && !/[<>]/.test(validateFeedback({ ...good, liked: '<b>hi</b>' }).value.liked), 'length capped and angle brackets removed')
const res = () => { const r = { code: 0, body: null, status(c) { r.code = c; return r }, json(b) { r.body = b; return r }, end() { return r } }; return r }
let inserted = [], limit = false, notifications = 0
const H = (over = {}) => makeHandler({ sql: async (...a) => { inserted.push(a); return [] }, dbLimited: async () => limit, notify: async () => { notifications++; return { ok: true } }, ...over })
let r = res(); await H()({ method: 'POST', headers: {}, body: good }, r); ok(r.code === 201 && inserted.length === 1 && notifications === 1, 'valid submission saved and Formspree notification attempted')
r = res(); inserted = []; await H()({ method: 'POST', headers: {}, body: { ...good, website: 'http://bot' } }, r); ok(r.code === 201 && inserted.length === 0 && notifications === 1, 'honeypot filled: bot gets 201 but nothing is stored or emailed')
r = res(); await H()({ method: 'POST', headers: {}, body: { ...good, t: 500 } }, r); ok(r.code === 400 && inserted.length === 0, 'form submitted in under 2 seconds rejected')
r = res(); limit = true; await H()({ method: 'POST', headers: {}, body: good }, r); ok(r.code === 429 && inserted.length === 0, 'rate limit exceeded -> 429, nothing is stored'); limit = false
r = res(); await H()({ method: 'POST', headers: {}, body: { ...good, rating: 9 } }, r); ok(r.code === 400, 'invalid rating -> 400')
r = res(); await H({ sql: async () => { throw new Error('db down') } })({ method: 'POST', headers: {}, body: good }, r); ok(r.code === 503 && !r.body.ok && /could not save/.test(r.body.error) && notifications === 1, 'database failure -> 503; no email is sent and success is never faked')
r = res(); await H({ notify: async () => ({ ok: false, status: 500 }) })({ method: 'POST', headers: {}, body: good }, r); ok(r.code === 201, 'Formspree failure does not lose feedback already saved in the database')
r = res(); await H()({ method: 'GET', headers: {}, body: {} }, r); ok(r.code === 405, 'GET not allowed')
const { OCC, TPL } = await import('../src/lib/codec.js')
console.log(fail ? `\n${fail} FAILED` : '\nALL PASSED'); process.exit(fail ? 1 : 0)
