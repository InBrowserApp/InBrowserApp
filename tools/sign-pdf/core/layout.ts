import type { Box } from "../types"

function clamp(value: number, maximum: number) {
  return Math.min(maximum, Math.max(value, 0))
}

export function moveBox(box: Box, x: number, y: number): Box {
  return {
    ...box,
    x: clamp(x, 1 - box.width),
    y: clamp(y, 1 - box.height),
  }
}

export function maxWidth(aspect: number) {
  return Math.min(1, aspect)
}

export function sizeBox(x: number, y: number, size: number, aspect: number) {
  const width = (size / 100) * maxWidth(aspect)
  const height = width / aspect
  return moveBox({ x, y, width, height }, x, y)
}
