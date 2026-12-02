import { nearestIndex, type Annotation, type Point } from "./core/pattern"

const peaks = [
  { angle: 26.4, height: 980, width: 0.19 },
  { angle: 33.8, height: 460, width: 0.26 },
  { angle: 38.2, height: 670, width: 0.22 },
  { angle: 46.5, height: 530, width: 0.33 },
  { angle: 56.1, height: 340, width: 0.28 },
  { angle: 64.8, height: 210, width: 0.36 },
  { angle: 71.4, height: 160, width: 0.31 },
]

export const examplePoints: Point[] = Array.from(
  { length: 1201 },
  (_, index) => {
    const angle = 20 + index / 20
    const baseline = 40 + 12 * Math.sin(angle / 6) + 6 * Math.cos(angle * 13)
    const intensity = peaks.reduce((sum, peak) => {
      const relative = (angle - peak.angle) / peak.width
      return sum + peak.height * Math.exp(-0.5 * relative ** 2)
    }, baseline)
    return { angle, intensity: Math.round(intensity * 100) / 100 }
  }
)

export const exampleLabels: Annotation[] = [
  { index: nearestIndex(examplePoints, 26.4), text: "26.4°" },
  { index: nearestIndex(examplePoints, 46.5), text: "46.5°" },
]
