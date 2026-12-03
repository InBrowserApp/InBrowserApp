import type { FrameSize } from "@workspace/local-media/frame"
import type { Box } from "./geometry"

export type Keyframe = { time: number; x: number; y: number }
export type Mosaic = { box: Box; keyframes: Keyframe[] }

export function putKeyframe(
  frames: readonly Keyframe[],
  time: number,
  box: Box
) {
  return [
    ...frames.filter((frame) => frame.time !== time),
    { time, x: box.x, y: box.y },
  ].sort((a, b) => a.time - b.time)
}

function positionBox(box: Box, x: number, y: number): Box {
  return {
    ...box,
    x: Math.max(0, Math.min(100 - box.width, x)),
    y: Math.max(0, Math.min(100 - box.height, y)),
  }
}

export function boxAtTime(
  box: Box,
  frames: readonly Keyframe[],
  time: number
): Box {
  const [first, ...rest] = frames
  if (!first) return box

  let from = first
  for (const to of rest) {
    if (time < to.time) {
      const fraction = Math.max(0, (time - from.time) / (to.time - from.time))
      return positionBox(
        box,
        from.x + (to.x - from.x) * fraction,
        from.y + (to.y - from.y) * fraction
      )
    }
    from = to
  }
  return positionBox(box, from.x, from.y)
}

export function editMosaic(current: Mosaic, next: Box, time: number): Mosaic {
  const previous = boxAtTime(current.box, current.keyframes, time)
  const dx = next.x - previous.x
  const dy = next.y - previous.y
  const resized =
    next.width !== previous.width || next.height !== previous.height
  if (!current.keyframes.length || (!dx && !dy))
    return { ...current, box: next }
  const keyframes = resized
    ? current.keyframes.map((frame) => ({
        ...frame,
        x: frame.x + dx,
        y: frame.y + dy,
      }))
    : putKeyframe(current.keyframes, time, next)
  return { box: next, keyframes }
}

function movingExtent(percent: number, pixels: number) {
  // An extra chroma step keeps the far edge covered when the position rounds down.
  return Math.min(pixels, 2 + Math.ceil((percent * pixels) / 200) * 2)
}

function movingPosition(percent: number, pixels: number, extent: number) {
  return Math.min(
    pixels - extent,
    Math.max(0, 2 * Math.floor((percent * pixels) / 200))
  )
}

export function movingRegion(box: Box, size: FrameSize, blockSize: number) {
  const width = movingExtent(box.width, size.width)
  const height = movingExtent(box.height, size.height)
  return {
    x: movingPosition(box.x, size.width, width),
    y: movingPosition(box.y, size.height, height),
    width,
    height,
    columns: Math.ceil(width / blockSize),
    rows: Math.ceil(height / blockSize),
  }
}

export function motionExpression(
  frames: readonly [Keyframe, ...Keyframe[]],
  axis: "x" | "y",
  pixels: number,
  extent: number
) {
  const [first, ...rest] = frames
  const terms = [String(first[axis])]
  let from = first
  for (const to of rest) {
    if (to[axis] !== from[axis]) {
      terms.push(
        `(${to[axis] - from[axis]})*clip((t-${from.time})/${to.time - from.time},0,1)`
      )
    }
    from = to
  }
  // Crop and overlay evaluate the same timestamp and round to the same grid.
  return `'2*clip(floor((${terms.join("+")})*${pixels}/200),0,${(pixels - extent) / 2})'`
}
