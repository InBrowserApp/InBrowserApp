import type { Point, XSpacing } from "./data"

export const graphWidth = 740
export const graphHeight = 475
export const defaultFrame = { left: 103, right: 704, top: 53, bottom: 373 }

function axis(domain: [number, number], start: number, end: number) {
  const magnitude = Math.max(Math.abs(domain[0]), Math.abs(domain[1])) || 1
  const scale = 10 ** Math.floor(Math.log10(magnitude)) || magnitude
  const min = domain[0] / scale
  const max = domain[1] / scale
  const padding = (max - min || 1) * 0.08
  const rawStep = (max - min + 2 * padding) / 4
  const power = 10 ** Math.floor(Math.log10(rawStep))
  const multiplier = [1, 2, 2.5, 5, 10].find((n) => n * power >= rawStep) ?? 10
  const step = multiplier * power
  const limit = Number.MAX_VALUE / scale
  const low = Math.max(
    min >= 0 && max > 0 ? 0 : -limit,
    Math.floor((min - padding) / step) * step
  )
  const high = Math.min(
    max <= 0 && min < 0 ? 0 : limit,
    Math.ceil((max + padding) / step) * step
  )
  const project = (value: number) =>
    start + (end - start) * ((value / scale - low) / (high - low))
  const tickCount = Math.min(10, Math.round((high - low) / step) + 1)
  const ticks = Array.from({ length: tickCount }, (_, i) => {
    const level = Math.min(high, low + step * i)
    return {
      position: start + (end - start) * ((level - low) / (high - low)),
      value: level * scale,
    }
  })
  return { ticks, project }
}

export function graphLayout(points: Point[], spacing: XSpacing) {
  let bounds: [number, number] = [Infinity, -Infinity]
  let xBounds: [number, number] = [Infinity, -Infinity]
  const categoryOrder = new Map<Point["x"], number>()

  for (const { x, y, error } of points) {
    bounds = [
      Math.min(bounds[0], y - (error?.lower ?? 0)),
      Math.max(bounds[1], y + (error?.upper ?? 0)),
    ]
    if (typeof x === "number") {
      xBounds = [Math.min(xBounds[0], x), Math.max(xBounds[1], x)]
    }
    if (!categoryOrder.has(x)) categoryOrder.set(x, categoryOrder.size)
  }

  const width =
    spacing === "categories"
      ? Math.max(graphWidth, defaultFrame.left + 36 + categoryOrder.size * 72)
      : graphWidth
  const frame = { ...defaultFrame, right: width - 36 }
  const y = axis(bounds, frame.bottom, frame.top)
  const numericX =
    spacing === "numeric"
      ? axis(xBounds, frame.left + 14, frame.right - 14)
      : null
  const categoryX = (index: number) =>
    frame.left +
    (frame.right - frame.left) * ((index + 0.5) / categoryOrder.size)

  const xTicks =
    numericX?.ticks ??
    Array.from(categoryOrder, ([value, index]) => ({
      value,
      position: categoryX(index),
    }))

  return {
    width,
    frame,
    yTicks: y.ticks,
    xTicks,
    marks: points.map((point) => ({
      point,
      cx: numericX
        ? numericX.project(Number(point.x))
        : categoryX(categoryOrder.get(point.x)!),
      cy: y.project(point.y),
      low: point.error ? y.project(point.y - point.error.lower) : null,
      high: point.error ? y.project(point.y + point.error.upper) : null,
    })),
  }
}
