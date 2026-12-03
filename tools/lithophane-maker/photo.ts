import type { PhotoGrid } from "./core/mesh"
import { thicknessAt } from "./core/thickness"

// A square grid at this resolution exports fewer than 14 MB of binary STL.
const maximumSamples = 360

export async function readPhoto(file: Blob) {
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()

    const width = image.naturalWidth
    const height = image.naturalHeight
    const scale = Math.min(1, maximumSamples / Math.max(width, height))
    const columns = Math.max(2, Math.round(width * scale))
    const rows = Math.max(2, Math.round(height * scale))
    const canvas = document.createElement("canvas")
    canvas.width = columns
    canvas.height = rows
    const context = canvas.getContext("2d", { alpha: false })
    if (!context) throw new Error("Could not read image pixels")

    context.fillStyle = "#fff"
    context.fillRect(0, 0, columns, rows)
    context.imageSmoothingQuality = "high"
    context.drawImage(image, 0, 0, columns, rows)
    const { data } = context.getImageData(0, 0, columns, rows)
    const brightness = new Uint8Array(columns * rows)
    for (let index = 0; index < brightness.length; index++) {
      const pixel = index * 4
      brightness[index] = Math.round(
        0.2126 * data[pixel]! +
          0.7152 * data[pixel + 1]! +
          0.0722 * data[pixel + 2]!
      )
    }
    return { ratio: width / height, grid: { columns, rows, brightness } }
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function drawBacklight(
  canvas: HTMLCanvasElement,
  { columns, rows, brightness }: PhotoGrid,
  minimum: number,
  maximum: number
) {
  canvas.width = columns
  canvas.height = rows
  const context = canvas.getContext("2d")
  if (!context) return

  const image = context.createImageData(columns, rows)
  for (let index = 0; index < brightness.length; index++) {
    const thickness = thicknessAt(brightness[index]!, minimum, maximum)
    const light = 255 * Math.exp(-0.5 * thickness)
    const pixel = index * 4
    image.data[pixel] = light
    image.data[pixel + 1] = light * 0.95
    image.data[pixel + 2] = light * 0.82
    image.data[pixel + 3] = 255
  }
  context.putImageData(image, 0, 0)
}
