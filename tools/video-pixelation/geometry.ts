import type { FrameSize } from "@workspace/local-media/frame"

export type Box = FrameSize & { x: number; y: number; unit: "%" }
export const initialBox: Box = {
  unit: "%",
  x: 25,
  y: 30,
  width: 50,
  height: 40,
}
export const blockSizes = [8, 16, 24, 32, 48, 64, 96, 128] as const

export function mosaicRegion(box: Box, size: FrameSize, blockSize: number) {
  // Round outward to the chroma grid so the box still covers the selected pixels.
  const x = Math.max(
    0,
    Math.min(size.width - 2, Math.floor((box.x * size.width) / 200) * 2)
  )
  const y = Math.max(
    0,
    Math.min(size.height - 2, Math.floor((box.y * size.height) / 200) * 2)
  )
  const right = Math.min(
    size.width,
    Math.ceil(((box.x + box.width) * size.width) / 200) * 2
  )
  const bottom = Math.min(
    size.height,
    Math.ceil(((box.y + box.height) * size.height) / 200) * 2
  )
  const width = Math.max(2, right - x)
  const height = Math.max(2, bottom - y)
  return {
    x,
    y,
    width,
    height,
    columns: Math.ceil(width / blockSize),
    rows: Math.ceil(height / blockSize),
  }
}
