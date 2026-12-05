// Lightweight image export for Festiva cards.
// Cards are pre-rendered after mounting so downloads and sharing are faster.

import { useEffect, useRef } from 'react'
import { toBlob } from 'html-to-image'

const blobCache = new Map()

export async function renderBlob(node, key, bg) {
  if (!node) {
    throw new Error('The greeting image is not ready yet.')
  }

  // Wait briefly for fonts without allowing font loading to stall export.
  if (document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise(resolve => setTimeout(resolve, 700))
    ])
  }

  const width = node.offsetWidth || 400

  const blob = await toBlob(node, {
    pixelRatio: Math.min(2, 900 / width),
    backgroundColor: bg || undefined,
    cacheBust: false,
    skipAutoScale: true
  })

  if (!blob) {
    throw new Error('Could not render the greeting image.')
  }

  blobCache.set(key, blob)

  return blob
}

export function useImage(ref, key, bg, deps = []) {
  const blob = useRef(null)

  useEffect(() => {
    let cancelled = false

    blob.current = null
    blobCache.delete(key)

    // Generate the image shortly after the card appears.
    const timer = setTimeout(async () => {
      try {
        const result = await renderBlob(ref.current, key, bg)

        if (!cancelled) {
          blob.current = result
        }
      } catch (error) {
        console.error('Background image generation failed:', error)
      }
    }, 120)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [ ref, key, bg, ...deps ])

  const getImage = async () => {
    if (blob.current) {
      return blob.current
    }

    const cached = blobCache.get(key)

    if (cached) {
      blob.current = cached
      return cached
    }

    const result = await renderBlob(ref.current, key, bg)

    blob.current = result

    return result
  }

  return [ getImage ]
}

export const saveBlob = (blob, name) => {
  if (!blob) {
    throw new Error('No image was generated.')
  }

  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')

  anchor.href = url
  anchor.download = name

  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()

  // Give the browser time to begin downloading before revoking the URL.
  setTimeout(() => {
    URL.revokeObjectURL(url)
  }, 15000)
}

export async function shareOrSave(blob, name, fallbackText = '') {
  if (!blob) {
    throw new Error('No image was generated.')
  }

  const file = new File([ blob ], name, {
    type: 'image/png'
  })

  // Use the native sharing interface when file sharing is supported.
  if (
    navigator.share &&
    navigator.canShare?.({ files: [ file ] })
  ) {
    try {
      await navigator.share({
        files: [ file ],
        title: 'Festiva greeting'
      })

      return 'shared'
    } catch (error) {
      if (error?.name === 'AbortError') {
        return 'cancelled'
      }

      // If sharing fails, fall back to downloading the image.
    }
  }

  saveBlob(blob, name)

  // Only copy text when another feature explicitly supplies it.
  if (fallbackText) {
    try {
      await navigator.clipboard?.writeText(fallbackText)
    } catch (error) {
      console.warn('Could not copy fallback text:', error)
    }
  }

  return 'downloaded'
}