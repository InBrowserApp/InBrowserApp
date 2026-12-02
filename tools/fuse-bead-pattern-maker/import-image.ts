import { PEGS, type Pattern } from "./pattern"

function rgb(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16)
  return [value >> 16, (value >> 8) & 255, value & 255] as const
}

export function quantize(data: Uint8ClampedArray, palette: Pattern["palette"]) {
  const colors = palette.map(({ hex }) => rgb(hex))
  return Array.from({ length: data.length / 4 }, (_, index) => {
    const offset = index * 4
    if (data[offset + 3]! < 128) return 0
    let chosen = 1
    let limit = Infinity
    for (const [color, [red, green, blue]] of colors.entries()) {
      const distance =
        (red - data[offset]!) ** 2 +
        (green - data[offset + 1]!) ** 2 +
        (blue - data[offset + 2]!) ** 2
      if (distance < limit) {
        chosen = color + 1
        limit = distance
      }
    }
    return chosen
  })
}

export async function importImage(
  file: File,
  pattern: Pattern
): Promise<Pattern> {
  const bitmap = await createImageBitmap(file)
  try {
    const canvas = document.createElement("canvas")
    canvas.width = pattern.columns * PEGS
    canvas.height = pattern.rows * PEGS
    const context = canvas.getContext("2d")!
    const scale = Math.min(
      canvas.width / bitmap.width,
      canvas.height / bitmap.height
    )
    const width = Math.max(1, Math.round(bitmap.width * scale))
    const height = Math.max(1, Math.round(bitmap.height * scale))
    context.imageSmoothingEnabled = scale < 1
    context.drawImage(
      bitmap,
      Math.floor((canvas.width - width) / 2),
      Math.floor((canvas.height - height) / 2),
      width,
      height
    )
    const data = context.getImageData(0, 0, canvas.width, canvas.height).data
    return { ...pattern, cells: quantize(data, pattern.palette) }
  } finally {
    bitmap.close()
  }
}
