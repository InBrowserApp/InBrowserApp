export const neutral = { temperature: 0, tint: 0 }
export type Settings = typeof neutral
export function isNeutral(settings: Settings) {
  return settings.temperature === 0 && settings.tint === 0
}

const linear = Array.from({ length: 256 }, (_, i) => {
  const s = i / 255
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
})

function table(gain: number) {
  return Uint8ClampedArray.from(linear, (value) => {
    const c = value * gain
    return 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)
  })
}

export function correction({ temperature, tint }: Settings) {
  const warm = 2 ** (temperature / 100)
  const green = 2 ** (-tint / 100)
  // Scale all three gains to preserve the luminance of the neutral reference.
  const scale = 0.2126 / warm + 0.7152 / green + 0.0722 * warm
  const r = table(warm * scale),
    g = table(green * scale),
    b = table(scale / warm)
  return (data: Uint8ClampedArray) => {
    for (let i = 0; i < data.length; i += 4) {
      data[i] = r[data[i]!]!
      data[i + 1] = g[data[i + 1]!]!
      data[i + 2] = b[data[i + 2]!]!
    }
  }
}

export function pick({ width, height, data }: ImageData, x: number, y: number) {
  const column = Math.max(0, Math.min(width - 1, Math.floor(x * width)))
  const row = Math.max(0, Math.min(height - 1, Math.floor(y * height)))
  const i = 4 * (row * width + column)
  const red = data[i]!,
    green = data[i + 1]!,
    blue = data[i + 2]!
  if (
    data[i + 3] !== 255 ||
    Math.min(red, green, blue) < 16 ||
    Math.max(red, green, blue) >= 253
  )
    return null
  const r = linear[red]!,
    g = linear[green]!,
    b = linear[blue]!
  // Solve R·warm = G·green = B/warm for the two logarithmic controls.
  const temperature = Math.round(50 * Math.log2(b / r))
  const tint = Math.round(100 * Math.log2(g / Math.sqrt(r * b)))
  if (Math.abs(temperature) > 100 || Math.abs(tint) > 100) return null
  return { temperature, tint }
}
