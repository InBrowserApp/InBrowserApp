import { parseNumber } from "@workspace/localized-number"

export type Point = Readonly<{ x: number; y: number }>
export type Scale = "linear" | "logarithmic"
export const ticks = ["X1", "X2", "Y1", "Y2"] as const
export type Tick = (typeof ticks)[number]
export type Anchors = Record<
  Tick,
  Readonly<{ pixel: Point | null; value: string }>
>
export type Scales = Readonly<{ x: Scale; y: Scale }>

type Calibration =
  | {
      status:
        | "incomplete"
        | "differentValues"
        | "positiveValues"
        | "axisGeometry"
    }
  | { status: "ready"; project: (point: Point) => Point | null }

function delta(to: Point, from: Point): Point {
  return { x: to.x - from.x, y: to.y - from.y }
}

function cross(a: Point, b: Point): number {
  return a.x * b.y - a.y * b.x
}

function parseTick(raw: string, language: string) {
  const text = raw.trim().replaceAll("−", "-")
  // Figure labels often use decimal points even when the site uses decimal commas.
  const asciiDecimal = /^[+-]?(?:\d+\.\d*|\.\d+)$/.test(text)
  return parseNumber(text, asciiDecimal ? "en" : language)
}

function interpolate(scale: Scale, start: number, end: number, amount: number) {
  if (amount === 0) return start
  if (amount === 1) return end
  if (scale === "logarithmic") {
    const a = Math.log10(start)
    return 10 ** (a + amount * (Math.log10(end) - a))
  }
  // The weighted form avoids overflow when the tick values have opposite signs.
  return (1 - amount) * start + amount * end
}

export function calibrate(
  anchors: Anchors,
  scales: Scales,
  language: string
): Calibration {
  const [x1, x2, y1, y2] = ticks.map((tick) => anchors[tick].pixel)
  if (!x1 || !x2 || !y1 || !y2) return { status: "incomplete" }
  const [a, b, c, d] = ticks.map((tick) =>
    parseTick(anchors[tick].value, language)
  )
  if (
    a.kind === "empty" ||
    b.kind === "empty" ||
    c.kind === "empty" ||
    d.kind === "empty"
  ) {
    return { status: "incomplete" }
  }
  if (
    a.kind !== "valid" ||
    b.kind !== "valid" ||
    c.kind !== "valid" ||
    d.kind !== "valid" ||
    a.value === b.value ||
    c.value === d.value
  ) {
    return { status: "differentValues" }
  }
  if (
    (scales.x === "logarithmic" && Math.min(a.value, b.value) <= 0) ||
    (scales.y === "logarithmic" && Math.min(c.value, d.value) <= 0)
  ) {
    return { status: "positiveValues" }
  }
  const horizontal = delta(x2, x1)
  const vertical = delta(y2, y1)
  const area = cross(horizontal, vertical)
  if (
    Math.abs(area) <=
    Number.EPSILON *
      Math.hypot(horizontal.x, horizontal.y) *
      Math.hypot(vertical.x, vertical.y)
  ) {
    return { status: "axisGeometry" }
  }
  return {
    status: "ready",
    project(point) {
      const x = interpolate(
        scales.x,
        a.value,
        b.value,
        cross(delta(point, x1), vertical) / area
      )
      const y = interpolate(
        scales.y,
        c.value,
        d.value,
        cross(horizontal, delta(point, y1)) / area
      )
      if (
        !Number.isFinite(x) ||
        !Number.isFinite(y) ||
        (scales.x === "logarithmic" && x === 0) ||
        (scales.y === "logarithmic" && y === 0)
      )
        return null
      return { x, y }
    },
  }
}

export function coordinateText(value: number): string {
  return String(Number(value.toPrecision(12)))
}

export function toCsv(points: readonly Point[]): string {
  return ["x,y", ...points.map(({ x, y }) => `${x},${y}`), ""].join("\r\n")
}
