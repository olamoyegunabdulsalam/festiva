// Input validation for public forms. Pure functions: no database, easy to test.
export const FEATURES = ['wishes', 'greeting-cards', 'daily-reflections', 'other']
const clean = (s, n) => String(s ?? '').replace(/[<>]/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, n)
export const EMAIL = /^[^\s@]{1,64}@[^\s@.]{1,100}(\.[^\s@.]{2,})+$/
export function validateFeedback(b = {}) {
  const rating = Number(b.rating), feature = String(b.feature || ''), liked = clean(b.liked, 1000), improve = clean(b.improve, 1000), email = clean(b.email, 120).toLowerCase()
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { ok: false, error: 'Please choose a rating from 1 to 5 stars.' }
  if (!FEATURES.includes(feature)) return { ok: false, error: 'Please choose which feature you used.' }
  if (email && !EMAIL.test(email)) return { ok: false, error: 'That email address does not look right. You can also leave it empty.' }
  if (((liked + ' ' + improve).match(/https?:\/\//gi) || []).length > 2) return { ok: false, error: 'Please remove the extra links from your message.' }
  return { ok: true, value: { rating, feature, liked: liked || null, improve: improve || null, email: email || null } }
}
