const colors = {
  gray: [151, 157, 166],
  blue: [83, 142, 198],
  black: [0, 0, 0],
} as const

export const edges = [5, 6.35, 7.5, 9.525, 10, 12.7, 15, 20] as const

export type Settings = {
  paper: "a4" | "letter"
  landscape: boolean
  style: "lines" | "major" | "dots"
  axis: "vertical" | "horizontal"
  edge: (typeof edges)[number]
  color: keyof typeof colors
}

export const initial: Settings = {
  paper: "a4",
  landscape: false,
  style: "lines",
  axis: "vertical",
  edge: 10,
  color: "blue",
}

type Point = { x: number; y: number }
type Line = { start: Point; end: Point; weight: number }

export function layout({
  paper,
  landscape,
  style,
  axis,
  edge,
  color,
}: Settings) {
  const [short, long] =
    paper === "a4" ? ([210, 297] as const) : ([215.9, 279.4] as const)
  const [width, height] = landscape
    ? ([long, short] as const)
    : ([short, long] as const)
  const vertical = axis === "vertical"
  // Work about a vertex at the page center. Swap axes for a flat base.
  // The half millimeter inset keeps the ink inside the 10 mm margins.
  const halfX = (vertical ? width : height) / 2 - 10.5
  const halfY = (vertical ? height : width) / 2 - 10.5
  const point = (x: number, y: number): Point => ({
    x: width / 2 + (vertical ? x : y),
    y: height / 2 + (vertical ? y : x),
  })
  const dots: Point[] = []
  const lines: Line[] = []
  const weight = (i: number) => (style === "major" && i % 5 === 0 ? 0.34 : 0.15)
  const root3 = Math.sqrt(3)
  const pitch = (edge * root3) / 2
  const count = Math.floor(halfX / pitch)
  for (let i = -count; i <= count; i++) {
    const x = i * pitch
    if (style === "dots") {
      // Every other column starts half a step lower.
      const offset = i % 2 === 0 ? 0 : edge / 2
      const first = Math.ceil((-halfY - offset) / edge)
      const last = Math.floor((halfY - offset) / edge)
      for (let k = first; k <= last; k++) dots.push(point(x, k * edge + offset))
    } else
      lines.push({
        start: point(x, -halfY),
        end: point(x, halfY),
        weight: weight(i),
      })
  }

  if (style !== "dots") {
    // Clip y = x / √3 + i × edge to the page and reflect for the other diagonal.
    const limit = Math.floor((halfY + halfX / root3) / edge)
    for (let i = -limit; i <= limit; i++) {
      const y = i * edge
      const a = Math.max(-halfX, (-halfY - y) * root3)
      const b = Math.min(halfX, (halfY - y) * root3)
      for (const sign of [-1, 1]) {
        lines.push({
          start: point(sign * a, a / root3 + y),
          end: point(sign * b, b / root3 + y),
          weight: weight(i),
        })
      }
    }
  }
  return { width, height, lines, dots, ink: colors[color], radius: 0.39 }
}
export type Sheet = ReturnType<typeof layout>
