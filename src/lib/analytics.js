// Anonymous, consent-aware analytics. Only the referring hostname/campaign label is recorded.
const K = 'festiva_vid', C = 'festiva_analytics_optout'
export const optedOut = () => { try { return localStorage.getItem(C) === '1' || navigator.doNotTrack === '1' } catch { return true } }
export const setOptOut = v => { try { v ? localStorage.setItem(C, '1') : localStorage.removeItem(C) } catch {} }
export function vid() {
  try { let v = localStorage.getItem(K); if (!v) { v = crypto.randomUUID(); localStorage.setItem(K, v) } return v } catch { return null }
}
function trafficSource() {
  try {
    const campaign = new URLSearchParams(location.search).get('utm_source')
    if (campaign) return `Campaign: ${campaign.replace(/[^\w .-]/g, '').slice(0, 40)}`
    if (!document.referrer) return 'Direct'
    const host = new URL(document.referrer).hostname.replace(/^www\./, '')
    return host && host !== location.hostname ? host.slice(0, 60) : 'Direct / internal'
  } catch { return 'Direct / unknown' }
}
export function track(name, page = location.pathname, ref) {
  try {
    if (optedOut()) return
    const v = vid(); if (!v) return
    if (name === 'page_view') {
      const k = 'pv2' + page
      if (sessionStorage.getItem(k)) return
      sessionStorage.setItem(k, '1')
      ref = trafficSource()
    }
    fetch('/api/track', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ vid: v, name, page, ref }) }).catch(() => {})
  } catch {}
}
