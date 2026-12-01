import { distanceBetween } from "@workspace/ui/lib/planar-measurement"
import type { Point } from "@workspace/ui/lib/planar-measurement"

export type Calibration = {
  from: Point
  to: Point
  millimetersPerPixel: number
}

export function calibrate(
  points: Point[],
  length: number,
  millimetersPerUnit: number
): Calibration | undefined {
  if (points.length !== 2) return
  const [from, to] = points as [Point, Point]
  const millimetersPerPixel =
    (length * millimetersPerUnit) / distanceBetween(from, to)
  if (!Number.isFinite(millimetersPerPixel) || millimetersPerPixel <= 0) return
  return { from, to, millimetersPerPixel }
}
