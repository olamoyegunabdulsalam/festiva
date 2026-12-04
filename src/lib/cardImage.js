// Fast, reliable image export: the PNG is rendered in the background as soon as the card is on screen,
// so Download / Share only have to hand over a finished file.
import { useEffect, useRef } from 'react'
import { toBlob, getFontEmbedCSS } from 'html-to-image'
const fonts = {}
export async function renderBlob(node, key, bg) {
  await document.fonts?.ready
  fonts[key] ??= getFontEmbedCSS(node).catch(() => '') // fonts are embedded once per card style, not on every click
  return toBlob(node, { pixelRatio: Math.min(3, 1080 / (node.offsetWidth || 400)), fontEmbedCSS: await fonts[key], backgroundColor: bg || undefined })
}
export function useImage(ref, key, bg, deps) {
  const blob = useRef(null)
  useEffect(() => { blob.current = null; let dead = false
    const t = setTimeout(async () => { try { const b = ref.current && await renderBlob(ref.current, key, bg); if (!dead) blob.current = b } catch {} }, 400)
    return () => { dead = true; clearTimeout(t) } }, deps)
  return [async () => blob.current || renderBlob(ref.current, key, bg)]
}
export const saveBlob = (b, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000) }
// Shares the IMAGE itself (WhatsApp, Instagram, Messages...) with an optional caption (omit text to share the image alone). Where the browser can't share files, saves the image (and copies the caption if one was given).
export async function shareOrSave(blob, name, text) {
  const file = new File([blob], name, { type: 'image/png' })
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share(text ? { files: [file], text, title: 'Festiva' } : { files: [file] }); return 'shared' } catch (e) { if (e?.name === 'AbortError') return 'cancelled' } }
  saveBlob(blob, name); if (text) { try { await navigator.clipboard.writeText(text) } catch {} }
  return 'saved'
}
