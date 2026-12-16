export const neutral = { brightness: 0, contrast: 0, saturation: 0 }
export type Settings = typeof neutral

// Work from the original sRGB pixels on every pass. Clamp once, on write.
export function adjust(data: Uint8ClampedArray, settings: Settings) {
  const contrast = 1 + settings.contrast / 100
  const offset = 127.5 * (1 - contrast) + (settings.brightness * 255) / 100
  const saturation = 1 + settings.saturation / 100
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]!,
      g = data[i + 1]!,
      b = data[i + 2]!
    const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b
    data[i] = (gray + (r - gray) * saturation) * contrast + offset
    data[i + 1] = (gray + (g - gray) * saturation) * contrast + offset
    data[i + 2] = (gray + (b - gray) * saturation) * contrast + offset
  }
}

export function isNeutral(settings: Settings) {
  return (
    settings.brightness === 0 &&
    settings.contrast === 0 &&
    settings.saturation === 0
  )
}
