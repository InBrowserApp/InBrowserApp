import { millimeters } from "@workspace/svg-pdf/svg"
import type { prepareArtwork } from "@workspace/svg-pdf/svg"

type SvgArtwork = ReturnType<typeof prepareArtwork>

export type DrawingUnit = "mm" | "in"

export function unitScale(unit: DrawingUnit) {
  return unit === "in" ? 1 / 25.4 : 1
}

export type Vertex = readonly [x: number, y: number]

export function svgViewport({ root, width, height }: SvgArtwork) {
  const [x, y, spanX, spanY] = root
    .getAttribute("viewBox")!
    .trim()
    .split(/[\s,]+/)
    .map(Number) as [number, number, number, number]
  const tokens = (root.getAttribute("preserveAspectRatio") ?? "")
    .trim()
    .split(/\s+/)
    .filter((token) => token && token !== "defer")
  const [align = "xMidYMid", mode] = tokens
  const meet = mode === "slice" ? Math.max : Math.min
  const uniform = meet(width / spanX, height / spanY)
  const scaleX = align === "none" ? width / spanX : uniform
  const scaleY = align === "none" ? height / spanY : uniform
  const bias = (alignment: string) =>
    alignment === "Min" ? 0 : alignment === "Max" ? 1 : 0.5
  const left = (width - spanX * scaleX) * bias(align.slice(1, 4))
  const top = (height - spanY * scaleY) * bias(align.slice(5))
  return {
    spanX,
    spanY,
    toCad(px: number, py: number): Vertex {
      return [
        millimeters(left + (px - x) * scaleX),
        millimeters(height - top - (py - y) * scaleY),
      ]
    },
  }
}
