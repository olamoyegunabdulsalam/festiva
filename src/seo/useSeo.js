import { useEffect } from 'react'
import { metaFor, OG_IMAGE, BRAND } from './data.js'
// Keeps <title>, description, canonical, share tags, robots and JSON-LD correct while people move around the app.
// Private pages (greetings, shared quotes) are marked noindex, and their server-provided share tags are left untouched.
const tag = (name, val, by = 'name') => { let el = document.head.querySelector(`meta[${by}="${name}"]`); if (!el) { el = document.createElement('meta'); el.setAttribute(by, name); document.head.appendChild(el) } el.setAttribute('content', val) }
export default function useSeo(pathname) {
  useEffect(() => {
    const m = metaFor(pathname)
    tag('robots', m.noindex ? 'noindex,nofollow' : 'index,follow')
    const ld = document.getElementById('seo-jsonld')
    if (m.noindex) { ld?.remove(); document.head.querySelector('link[rel="canonical"]')?.remove(); if (m.title) document.title = m.title; return }
    document.title = m.title; tag('description', m.description)
    let c = document.head.querySelector('link[rel="canonical"]'); if (!c) { c = document.createElement('link'); c.rel = 'canonical'; document.head.appendChild(c) } c.href = m.url
    tag('og:site_name', BRAND, 'property'); tag('og:type', 'website', 'property'); tag('og:title', m.title, 'property'); tag('og:description', m.description, 'property'); tag('og:url', m.url, 'property')
    tag('og:image', OG_IMAGE, 'property'); tag('og:image:width', '1200', 'property'); tag('og:image:height', '630', 'property')
    tag('twitter:card', 'summary_large_image'); tag('twitter:title', m.title); tag('twitter:description', m.description); tag('twitter:image', OG_IMAGE)
    let s = ld; if (!s) { s = document.createElement('script'); s.id = 'seo-jsonld'; s.type = 'application/ld+json'; document.head.appendChild(s) } s.textContent = JSON.stringify(m.jsonLd)
  }, [pathname])
}
