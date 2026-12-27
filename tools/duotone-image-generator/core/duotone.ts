export type Pair = { shadow: string; highlight: string }
function rgb(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16)
  return [value >> 16, (value >> 8) & 255, value & 255]
}

export function duotoneRows(source: ImageData, amount: number, pair: Pair) {
  const dark = rgb(pair.shadow)
  const light = rgb(pair.highlight)
  const strength = amount / 100
  const pixels = source.data
  return (output: ImageData, top: number) => {
    const start = top * source.width * 4
    const data = output.data
    for (let i = 0; i < data.length; i += 4) {
      const p = start + i
      // Use unrounded luma so neighboring tones stay smooth.
      const luma =
        (299 * pixels[p]! + 587 * pixels[p + 1]! + 114 * pixels[p + 2]!) /
        255000
      for (let c = 0; c < 3; c++) {
        const mapped = dark[c]! + (light[c]! - dark[c]!) * luma
        data[i + c] = Math.round(
          pixels[p + c]! * (1 - strength) + mapped * strength
        )
      }
      data[i + 3] = pixels[p + 3]!
    }
  }
}
