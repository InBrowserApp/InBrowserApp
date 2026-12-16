export const steps = {
  "3": 3,
  "4": 4,
  "5": 5,
  "10": 10,
  "1/8": 25.4 / 8,
  "1/5": 25.4 / 5,
  "1/4": 25.4 / 4,
}
export type Settings = {
  paper: "a4" | "letter"
  style: "square" | "major" | "dots"
  spacing: keyof typeof steps
  color: "gray" | "blue"
}

export function layout(settings: Settings) {
  const [width, height] =
    settings.paper === "a4" ? ([210, 297] as const) : ([215.9, 279.4] as const)
  const step = steps[settings.spacing]
  // Keep full cells and at least 10 mm of clearance on each side.
  function positions(size: number) {
    const count = Math.floor((size - 20) / step)
    const start = (size - count * step) / 2
    return Array.from({ length: count + 1 }, (_, i) => start + step * i)
  }
  const xs = positions(width)
  const ys = positions(height)
  const ink =
    settings.color === "gray"
      ? ([155, 155, 155] as const)
      : ([92, 151, 210] as const)
  const thickness = (i: number) =>
    settings.style === "major" && i % 5 === 0 ? 0.34 : 0.14
  const lines =
    settings.style === "dots"
      ? []
      : [
          ...xs.map((x, i) => ({
            x1: x,
            y1: ys[0]!,
            x2: x,
            y2: ys.at(-1)!,
            weight: thickness(i),
          })),
          ...ys.map((y, i) => ({
            x1: xs[0]!,
            y1: y,
            x2: xs.at(-1)!,
            y2: y,
            weight: thickness(i),
          })),
        ]
  return { width, height, xs, ys, ink, lines, radius: 0.31 }
}
export type Grid = ReturnType<typeof layout>
