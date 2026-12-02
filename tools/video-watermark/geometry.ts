import type { FrameSize } from "@workspace/local-media/frame"

export const anchors = {
  topLeft: [0, 0],
  topRight: [1, 0],
  center: [0.5, 0.5],
  bottomLeft: [0, 1],
  bottomRight: [1, 1],
} as const

export type Position = keyof typeof anchors
export type Placement = FrameSize & { x: number; y: number }

export function watermarkPlacement(
  frame: FrameSize,
  logo: FrameSize,
  position: Position,
  percent: number
): Placement {
  const shortSide = Math.min(frame.width, frame.height)
  const scale =
    (shortSide * percent) / (100 * Math.max(logo.width, logo.height))
  const width = Math.max(2, Math.round((logo.width * scale) / 2) * 2)
  const height = Math.max(2, Math.round((logo.height * scale) / 2) * 2)
  const margin = Math.floor((shortSide * 0.03) / 2) * 2
  const [horizontal, vertical] = anchors[position]
  // Even offsets match chroma alignment in the exported MP4.
  return {
    width,
    height,
    x:
      Math.floor(
        (margin + (frame.width - width - 2 * margin) * horizontal) / 2
      ) * 2,
    y:
      Math.floor(
        (margin + (frame.height - height - 2 * margin) * vertical) / 2
      ) * 2,
  }
}
