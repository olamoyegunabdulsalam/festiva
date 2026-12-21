// Settings that belong to the site owner. Set them in Vercel -> Settings -> Environment Variables (names must start with VITE_).
// Nothing here is a secret. Leave a value empty to hide the matching link: nothing is ever shown that points nowhere.
export const SUPPORT_URL = import.meta.env.VITE_BUYMEACOFFEE_URL || ''  // your Buy Me a Coffee page, e.g. https://buymeacoffee.com/yourname
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || ''  // optional public contact email (shown on /contact)
export const PORTFOLIO_URL = import.meta.env.VITE_PORTFOLIO_URL || ''  // optional portfolio / social page of the creator
