// Drop your own artwork into src/assets and it is picked up automatically (no code changes):
//   santa.svg | santa.png          -> Santa on the Christmas greeting card
//   santa-countdown.png | .webp    -> big Santa beside the Christmas countdown
const f = import.meta.glob('../assets/*.{svg,png,webp,jpg,jpeg}', { eager: true, query: '?url', import: 'default' })
export const asset = n => { const k = Object.keys(f).find(p => new RegExp(`/${n}\\.[a-z]+$`).test(p)); return k ? f[k] : null }
