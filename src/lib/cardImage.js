// Fast, reliable image export: the PNG is rendered in the background as soon as the card is on screen,
// so Download / Share only have to hand over a finished file.
import { useEffect, useRef } from 'react'
import { toBlob, getFontEmbedCSS } from 'html-to-image'
const fonts = {}
export async function renderBlob(node, key, bg) {
  await document.fonts?.ready
  fonts[key] ??= getFontEmbedCSS(node).catch(() => '') // fonts are embedded once per card style, not on every click
  return toBlob(node, { pixelRatio: Math.min(3, 1080 / (node.offsetWidth || 400)), fontEmbedCSS: await fonts[key], style: { borderRadius: '0', boxShadow: 'none' } }) // never force a backgroundColor: it painted over solid-colour designs and hid their dark text
}
export function useImage(ref, key, bg, deps) {
  const blob = useRef(null)
  useEffect(() => { blob.current = null; let dead = false
    const t = setTimeout(async () => { try { const b = ref.current && await renderBlob(ref.current, key, bg); if (!dead) blob.current = b } catch {} }, 150)
    return () => { dead = true; clearTimeout(t) } }, deps)
  const get = async () => (blob.current ||= await renderBlob(ref.current, key, bg))
  get.peek = () => blob.current // finished image, if ready
  return [get]
}
export const saveBlob = (b, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000) }
// Shares the image file ONLY (same picture as Download): no title, no caption, no copied text.
// A caption is added only if the caller passes one (the greeting card uses it for its link).
export async function shareOrSave(blob, name, text) {
  const file = new File([blob], name, { type: 'image/png' })
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share(text ? { files: [file], text } : { files: [file] }); return 'shared' } catch (e) { if (e?.name === 'AbortError') return 'cancelled' }
  }
  saveBlob(blob, name) // browser can't share files: give the image itself
  if (text) try { await navigator.clipboard.writeText(text) } catch {}
  return 'saved'
}
