export type Point = [number, number]

export const presets = {
  hexagon: [
    [25, 0],
    [75, 0],
    [100, 50],
    [75, 100],
    [25, 100],
    [0, 50],
  ],
  triangle: [
    [50, 0],
    [100, 100],
    [0, 100],
  ],
  diamond: [
    [50, 0],
    [100, 50],
    [50, 100],
    [0, 50],
  ],
  arrow: [
    [0, 25],
    [60, 25],
    [60, 0],
    [100, 50],
    [60, 100],
    [60, 75],
    [0, 75],
  ],
  slant: [
    [0, 0],
    [100, 0],
    [100, 78],
    [0, 100],
  ],
  star: [
    [50, 0],
    [62, 35],
    [100, 35],
    [69, 58],
    [81, 95],
    [50, 72],
    [19, 95],
    [31, 58],
    [0, 35],
    [38, 35],
  ],
} satisfies Record<string, Point[]>

export function polygon(points: Point[]) {
  return (
    "polygon(" + points.map(([x, y]) => x + "% " + y + "%").join(", ") + ")"
  )
}

export function percent(value: number) {
  return Math.min(100, Math.max(0, Math.round(value * 10) / 10))
}
