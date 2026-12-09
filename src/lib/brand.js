// One place that decides the site address shown on every card.
// Set VITE_SITE_HOST in Vercel (e.g. festiva-a.vercel.app) to pin it; otherwise it follows the current domain.
export const siteHost = () => import.meta.env.VITE_SITE_HOST || (typeof location !== 'undefined' ? location.host : 'festiva-a.vercel.app')