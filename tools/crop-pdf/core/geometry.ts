import type { PageViewport } from "pdfjs-dist"

export type Rectangle = { x: number; y: number; width: number; height: number }
export type Margins = {
  top: number
  right: number
  bottom: number
  left: number
}
export type Settings =
  | { mode: "auto"; padding: number }
  | { mode: "manual"; margins: Margins }

export const pointsPerMillimeter = 72 / 25.4

export function visibleContent({ data, width, height }: ImageData) {
  let left = width
  let top = height
  let right = 0
  let bottom = 0
  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      const index = (row * width + column) * 4
      if (Math.min(data[index]!, data[index + 1]!, data[index + 2]!) >= 245)
        continue
      left = Math.min(left, column)
      top = Math.min(top, row)
      right = Math.max(right, column + 1)
      bottom = Math.max(bottom, row + 1)
    }
  }
  if (!right) return undefined
  return { x: left, y: top, width: right - left, height: bottom - top }
}

export function cropRectangle(
  { width, height }: Pick<Rectangle, "width" | "height">,
  settings: Settings,
  content?: Rectangle
): Rectangle | undefined {
  if (settings.mode === "manual") {
    const { left, right, top, bottom } = settings.margins
    const croppedWidth = width - left - right
    const croppedHeight = height - top - bottom
    if (croppedWidth <= 0 || croppedHeight <= 0) return undefined
    return { x: left, y: top, width: croppedWidth, height: croppedHeight }
  }
  if (!content) return { x: 0, y: 0, width, height }
  const { padding } = settings
  const x = Math.max(0, content.x - padding)
  const y = Math.max(0, content.y - padding)
  const right = Math.min(width, content.x + content.width + padding)
  const bottom = Math.min(height, content.y + content.height + padding)
  return { x, y, width: right - x, height: bottom - y }
}

export function toPdfBox(
  viewport: Pick<PageViewport, "convertToPdfPoint">,
  { x, y, width, height }: Rectangle
): Rectangle {
  const [startX, startY] = viewport.convertToPdfPoint(x, y) as [number, number]
  const [endX, endY] = viewport.convertToPdfPoint(x + width, y + height) as [
    number,
    number,
  ]
  return {
    x: Math.min(startX, endX),
    y: Math.min(startY, endY),
    width: Math.abs(endX - startX),
    height: Math.abs(endY - startY),
  }
}
