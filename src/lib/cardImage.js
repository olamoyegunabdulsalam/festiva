import { useEffect, useRef } from 'react'
import { toBlob } from 'html-to-image'

const blobCache = new Map()

// Convert container query units into pixels before PNG rendering.
// This helps html-to-image preserve text sizes and spacing.
function convertContainerUnits(element, width) {
  const elements = [ element, ...element.querySelectorAll('*') ]
  const pattern = /(-?\d*\.?\d+)cqw/g

  elements.forEach((el) => {
    const style = el.getAttribute('style')

    if (style && style.includes('cqw')) {
      const updatedStyle = style.replace(pattern, (_, value) => {
        return `${(parseFloat(value) * width) / 100}px`
      })

      el.setAttribute('style', updatedStyle)
    }
  })
}

export async function renderBlob(node, key, bg) {
  if (!node) {
    throw new Error('The greeting image is not ready yet.')
  }

  if (document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise(resolve => setTimeout(resolve, 1000))
    ])
  }

  const width = node.offsetWidth || 400
  const height = node.offsetHeight || width

  // Work on a temporary copy so the visible card is unchanged.
  const clone = node.cloneNode(true)

  clone.style.width = `${width}px`
  clone.style.height = `${height}px`
  clone.style.position = 'fixed'
  clone.style.left = '-10000px'
  clone.style.top = '0'
  clone.style.margin = '0'
  clone.style.transform = 'none'

  convertContainerUnits(clone, width)

  document.body.appendChild(clone)

  try {
    const blob = await toBlob(clone, {
      pixelRatio: Math.min(2, 1200 / width),
      backgroundColor: bg || undefined,
      cacheBust: false,
      skipAutoScale: true
    })

    if (!blob) {
      throw new Error('Could not render the greeting image.')
    }

    blobCache.set(key, blob)

    return blob
  } finally {
    clone.remove()
  }
}

export function useImage(ref, key, bg, deps = []) {
  const blob = useRef(null)

  useEffect(() => {
    let cancelled = false

    blob.current = null
    blobCache.delete(key)

    const timer = setTimeout(async () => {
      try {
        const result = await renderBlob(ref.current, key, bg)

        if (!cancelled) {
          blob.current = result
        }
      } catch (error) {
        console.error('Image generation failed:', error)
      }
    }, 150)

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

  setTimeout(() => URL.revokeObjectURL(url), 15000)
}

export async function shareOrSave(blob, name, fallbackText = '') {
  if (!blob) {
    throw new Error('No image was generated.')
  }

  const file = new File([ blob ], name, {
    type: 'image/png'
  })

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
    }
  }

  saveBlob(blob, name)

  if (fallbackText) {
    try {
      await navigator.clipboard?.writeText(fallbackText)
    } catch (error) {
      console.warn('Clipboard unavailable:', error)
    }
  }

  return 'downloaded'
}