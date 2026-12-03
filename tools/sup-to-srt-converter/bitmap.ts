import type { SubtitleFrame } from "libbitsub/pkg"

export function frameImage(frame: SubtitleFrame) {
  const parts = []
  for (let index = 0; index < frame.compositionCount; index++) {
    const part = frame.getComposition(index)
    if (!part) continue
    try {
      const { x, y, width, height } = part
      parts.push({ x, y, width, height, pixels: part.getRgba() })
    } finally {
      part.free()
    }
  }
  if (!parts.length) return undefined

  const left = Math.min(...parts.map(({ x }) => x))
  const top = Math.min(...parts.map(({ y }) => y))
  const width = Math.max(...parts.map((part) => part.x + part.width)) - left
  const height = Math.max(...parts.map((part) => part.y + part.height)) - top
  if (width < 1 || height < 1 || width * height > 16_777_216) return undefined

  const canvas = document.createElement("canvas")
  const layer = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const target = canvas.getContext("2d")!
  const context = layer.getContext("2d")!
  for (const part of parts) {
    layer.width = part.width
    layer.height = part.height
    const data = context.createImageData(part.width, part.height)
    data.data.set(part.pixels)
    context.putImageData(data, 0, 0)
    target.drawImage(layer, part.x - left, part.y - top)
  }
  return target.getImageData(0, 0, width, height)
}

export function paintSubtitle(
  canvas: HTMLCanvasElement,
  image: ImageData,
  padding: number
) {
  const { data } = image
  let brightness = 0
  let opacity = 0
  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3]!
    brightness +=
      alpha * (data[i]! * 0.299 + data[i + 1]! * 0.587 + data[i + 2]! * 0.114)
    opacity += alpha
  }
  canvas.width = image.width + padding * 2
  canvas.height = image.height + padding * 2
  const context = canvas.getContext("2d")!
  context.putImageData(image, padding, padding)
  context.globalCompositeOperation = "destination-over"
  context.fillStyle = brightness >= opacity * 128 ? "black" : "white"
  context.fillRect(0, 0, canvas.width, canvas.height)
}
