import { createBoxBlur } from "@tool/image-redactor/blur"

function brightness(data: Uint8ClampedArray, i: number) {
  return (54 * data[i]! + 183 * data[i + 1]! + 19 * data[i + 2]!) / 256
}

export function sketchRows(source: ImageData, amount: number) {
  const { data, width, height } = source
  // Scale the neighborhood with the photo, independent of the preview zoom.
  const radius = Math.max(width, height) / 160
  const blur = createBoxBlur(data, width, height, radius)
  const strength = amount / 100
  return (output: ImageData, top: number) => {
    const out = output.data
    // Reuse the output strip for the alpha-weighted neighborhood colors.
    blur(out)
    for (let i = 0, j = top * width * 4; i < out.length; i += 4, j += 4) {
      const gray = brightness(data, j)
      const local = brightness(out, i)
      // A soft denominator limits noise amplification in deep shadows.
      const edge = Math.max(0, local - gray) / (local + 32)
      const tone = 255 - strength * (0.36 * (255 - gray) + 580 * edge)
      out[i] = out[i + 1] = out[i + 2] = tone
      out[i + 3] = data[j + 3]!
    }
  }
}
