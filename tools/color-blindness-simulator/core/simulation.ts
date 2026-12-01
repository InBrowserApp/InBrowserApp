import { matrices, type Matrix, type VisionType } from "./matrices"

function toLinear(value: number) {
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

const linear = Float64Array.from({ length: 256 }, (_, channel) =>
  toLinear(channel / 255)
)
const nextChannel = Float64Array.from({ length: 256 }, (_, channel) =>
  toLinear((channel + 0.5) / 255)
)

// At this resolution each linear bucket spans less than one 8-bit sRGB
// step, even near black. Check the exact halfway point to round each pixel.
const buckets = 4096
const srgb = Uint8Array.from({ length: buckets }, (_, index) => {
  const value = index / buckets
  return Math.round(
    255 *
      (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055)
  )
})

function toSrgb(value: number) {
  if (value <= 0) return 0
  if (value >= 1) return 255
  const lower = srgb[Math.floor(value * buckets)]!
  return lower + Number(value >= nextChannel[lower]!)
}

function parameters(type: VisionType, strength: number) {
  const position = strength / 10
  const step = Math.floor(position)
  const start = matrices[type][step]!
  const fraction = position - step
  if (!fraction) return start

  const end = matrices[type][step + 1]!
  return start.map(
    (value, index) => value + (end[index]! - value) * fraction
  ) as unknown as Matrix
}

function simulate(
  pixels: Uint8ClampedArray,
  type: VisionType,
  strength: number
) {
  if (strength === 0) return

  const [rr, rg, rb, gr, gg, gb, br, bg, bb] = parameters(type, strength)
  for (let index = 0; index < pixels.length; index += 4) {
    const red = linear[pixels[index]!]!
    const green = linear[pixels[index + 1]!]!
    const blue = linear[pixels[index + 2]!]!
    pixels[index] = toSrgb(rr * red + rg * green + rb * blue)
    pixels[index + 1] = toSrgb(gr * red + gg * green + gb * blue)
    pixels[index + 2] = toSrgb(br * red + bg * green + bb * blue)
  }
}

export { simulate }
