function darkestChannel(pixels: Uint8ClampedArray, index: number) {
  return Math.min(pixels[index]!, pixels[index + 1]!, pixels[index + 2]!)
}

/** Screen out pages with dark specks, connected marks, or widespread shading. */
export function looksBlank(pixels: Uint8ClampedArray, width: number) {
  const count = pixels.length / 4
  const stride = width * 4
  const darkLimit = count * 0.0001
  const shadedLimit = count * 0.005
  let dark = 0
  let shaded = 0
  for (let index = 0; index < pixels.length; index += 4) {
    const tone = darkestChannel(pixels, index)
    if (tone < 180 && ++dark > darkLimit) return false
    if (tone < 242 && ++shaded > shadedLimit) return false
    if (tone < 235) {
      const hasMarkToLeft =
        index % stride !== 0 && darkestChannel(pixels, index - 4) < 235
      const hasMarkAbove =
        index >= stride && darkestChannel(pixels, index - stride) < 235
      if (hasMarkToLeft || hasMarkAbove) return false
    }
  }
  return true
}
