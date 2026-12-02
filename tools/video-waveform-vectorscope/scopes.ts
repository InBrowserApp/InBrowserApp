export const waveformWidth = 320
export const waveformHeight = 101
export const vectorSize = 201

const vectorExtent = 0.55

export function sampleDimensions(width: number, height: number) {
  const scale = Math.min(1, 640 / Math.max(width, height))
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  }
}

export function toLumaAndChroma(red: number, green: number, blue: number) {
  const luma = 0.2126 * red + 0.7152 * green + 0.0722 * blue
  return { luma, cb: (blue - luma) / 1.8556, cr: (red - luma) / 1.5748 }
}

function vectorCoordinates(cb: number, cr: number) {
  return { x: 0.5 + cb / (2 * vectorExtent), y: 0.5 - cr / (2 * vectorExtent) }
}

const colors = [
  { label: "R", color: "#ff8580", rgb: [0.75, 0, 0] },
  { label: "M", color: "#fb99e7", rgb: [0.75, 0, 0.75] },
  { label: "B", color: "#a0b4ff", rgb: [0, 0, 0.75] },
  { label: "C", color: "#79dee7", rgb: [0, 0.75, 0.75] },
  { label: "G", color: "#7ee5a8", rgb: [0, 0.75, 0] },
  { label: "Y", color: "#f4df82", rgb: [0.75, 0.75, 0] },
] as const

export const colorTargets = colors.map(
  ({ rgb: [red, green, blue], label, color }) => {
    const { cb, cr } = toLumaAndChroma(red, green, blue)
    return { ...vectorCoordinates(cb, cr), label, color }
  }
)

export function analyzeFrame(
  rgba: Uint8ClampedArray,
  width: number,
  height: number
) {
  const waveform = new Uint32Array(waveformWidth * waveformHeight)
  const vectorscope = new Uint32Array(vectorSize * vectorSize)
  const columns = Array.from({ length: width }, (_, x) =>
    width === 1
      ? Math.floor(waveformWidth / 2)
      : Math.round((x / (width - 1)) * (waveformWidth - 1))
  )
  let minimum = Infinity
  let maximum = -Infinity

  for (let y = 0, pixel = 0; y < height; y++) {
    for (let x = 0; x < width; x++, pixel += 4) {
      if (!rgba[pixel + 3]) continue
      const { luma, cb, cr } = toLumaAndChroma(
        rgba[pixel]! / 255,
        rgba[pixel + 1]! / 255,
        rgba[pixel + 2]! / 255
      )
      const level = Math.round((1 - luma) * (waveformHeight - 1))
      const wave = level * waveformWidth + columns[x]!
      waveform[wave] = waveform[wave]! + 1

      const point = vectorCoordinates(cb, cr)
      const vector =
        Math.round(point.y * (vectorSize - 1)) * vectorSize +
        Math.round(point.x * (vectorSize - 1))
      vectorscope[vector] = vectorscope[vector]! + 1

      minimum = Math.min(minimum, luma)
      maximum = Math.max(maximum, luma)
    }
  }

  const range = minimum === Infinity ? null : { minimum, maximum }
  return { waveform, vectorscope, range }
}

export function drawTrace(
  context: CanvasRenderingContext2D,
  image: ImageData,
  counts: Uint32Array,
  color: readonly [number, number, number]
) {
  let peak = 0
  for (const count of counts) peak = Math.max(peak, count)
  const [r, g, b] = color
  for (let i = 0, pixel = 0; i < counts.length; i++, pixel += 4) {
    const count = counts[i]!
    image.data[pixel] = r
    image.data[pixel + 1] = g
    image.data[pixel + 2] = b
    image.data[pixel + 3] = count ? 72 + 183 * Math.sqrt(count / peak) : 0
  }
  context.putImageData(image, 0, 0)
}
