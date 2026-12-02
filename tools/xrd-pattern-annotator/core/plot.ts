import { plotPoints, type Annotation, type Point } from "./pattern"

export const plotWidth = 520
export const plotHeight = 332
export const frame = { left: 80, right: 497, top: 64, bottom: 281 }
const ticks = [0, 0.25, 0.5, 0.75, 1]

const placeX = (fraction: number) =>
  frame.left + fraction * (frame.right - frame.left)
const placeY = (fraction: number) =>
  frame.bottom - fraction * (frame.bottom - frame.top)
const interpolate = (low: number, high: number, fraction: number) =>
  low * (1 - fraction) + high * fraction

export function layoutPattern(points: readonly Point[]) {
  const start = points[0]!.angle
  const end = points.at(-1)!.angle
  let low = points[0]!.intensity
  let high = low
  for (const { intensity } of points) {
    low = Math.min(low, intensity)
    high = Math.max(high, intensity)
  }
  const scale = Math.max(1, Math.abs(low), Math.abs(high))
  const bottom = low / scale
  const span = high / scale - bottom
  const project = ({ angle, intensity }: Point) => ({
    x: placeX((angle - start) / (end - start)),
    y: placeY(span === 0 ? 0.5 : (intensity / scale - bottom) / span),
  })
  return {
    project,
    angleAt: (x: number) =>
      interpolate(start, end, (x - frame.left) / (frame.right - frame.left)),
    xTicks: ticks.map((fraction) => ({
      x: placeX(fraction),
      value: interpolate(start, end, fraction),
    })),
    yTicks: (span === 0 ? [0.5] : ticks).map((fraction) => ({
      y: placeY(fraction),
      value: interpolate(low, high, fraction),
    })),
    path: plotPoints(points, 650)
      .map((point, index) => {
        const { x, y } = project(point)
        return `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`
      })
      .join(" "),
  }
}

export function positionLabels(
  points: readonly Point[],
  annotations: readonly Annotation[],
  layout: ReturnType<typeof layoutPattern>
) {
  const lanes: number[] = []
  const labels = annotations.map(({ index, text }) => {
    const point = layout.project(points[index]!)
    const textWidth = [...text].reduce(
      (width, character) =>
        width + (character.codePointAt(0)! >= 0x2e80 ? 18 : 10),
      0
    )
    const width = Math.min(220, Math.max(22, textWidth + 10))
    const x = Math.min(
      plotWidth - 10 - width / 2,
      Math.max(10 + width / 2, point.x)
    )
    const freeLane = lanes.findIndex((right) => right + 5 <= x - width / 2)
    const lane = freeLane === -1 ? lanes.length : freeLane
    lanes[lane] = x + width / 2
    return {
      index,
      text,
      x,
      y: 47 - lane * 16,
      point,
      compressed: textWidth > 210,
    }
  })
  return { labels, offset: 16 * Math.max(0, lanes.length - 3) }
}
