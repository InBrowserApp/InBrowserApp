import type { Layout } from "../types"

export function slideSize(layout: Layout, ratio: number) {
  const aspect = layout === "wide" ? 16 / 9 : Math.min(5, Math.max(0.2, ratio))
  const width = (40 / 3) * Math.min(1, aspect)
  return { width, height: width / aspect }
}
export function fit(
  slide: { width: number; height: number },
  width: number,
  height: number
) {
  const scale = Math.min(slide.width / width, slide.height / height)
  const w = width * scale,
    h = height * scale
  return { x: (slide.width - w) / 2, y: (slide.height - h) / 2, w, h }
}
export function jpegSize(data: string) {
  const padding = data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0
  return ((data.length - data.indexOf(",") - 1) * 3) / 4 - padding
}
