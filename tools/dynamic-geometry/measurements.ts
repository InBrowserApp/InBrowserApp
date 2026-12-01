import type { Geometry, Shape } from "./core/model"

export function linearMeasure(
  geometry: Geometry | undefined
): number | undefined {
  if (geometry?.type === "measure") return geometry.value
  if (geometry?.type === "line" && geometry.range.every(Number.isFinite)) {
    return (
      Math.hypot(geometry.vector.x, geometry.vector.y) *
      (geometry.range[1] - geometry.range[0])
    )
  }
  return undefined
}

export function measure(
  { kind, position: labelPosition, parameter: scale }: Shape,
  [first, second]: Geometry[]
): Geometry | undefined {
  if (kind === "area") {
    if (first?.type !== "polygon") return
    const { vertices } = first
    const origin = vertices[0]!
    let twiceArea = 0
    let x = 0
    let y = 0
    vertices.forEach((a, index) => {
      const b = vertices[(index + 1) % vertices.length]!
      twiceArea +=
        (a.x - origin.x) * (b.y - origin.y) -
        (a.y - origin.y) * (b.x - origin.x)
      x += a.x
      y += a.y
    })
    return {
      type: "measure",
      position: labelPosition ?? {
        x: x / vertices.length,
        y: y / vertices.length,
      },
      value: Math.abs(twiceArea / 2) * (scale ?? 1) ** 2,
      unit: scale === undefined ? "" : " px²",
    }
  }
  if (first?.type !== "line") return
  const length = linearMeasure(first)
  const divisor = kind === "lengthRatio" ? linearMeasure(second) : 1
  if (length === undefined || !divisor) return
  const value = (length / divisor) * (scale ?? 1)
  if (!Number.isFinite(value)) return
  const t = (first.range[0] + first.range[1]) / 2
  return {
    type: "measure",
    position: labelPosition ?? {
      x: first.start.x + t * first.vector.x,
      y: first.start.y + t * first.vector.y,
    },
    value,
    unit: scale === undefined ? "" : " px",
  }
}

export function calculate(
  shape: Shape,
  [first, second]: Geometry[]
): Geometry | undefined {
  if (first?.type !== "measure") return
  if (shape.operation !== "square" && second?.type !== "measure") return
  const operand = second?.type === "measure" ? second.value : 0
  const value =
    shape.operation === "square"
      ? first.value ** 2
      : shape.operation === "add"
        ? first.value + operand
        : first.value / operand
  if (!Number.isFinite(value)) return
  const unit =
    shape.operation === "square" && first.unit === " px"
      ? " px²"
      : shape.operation === "add" &&
          second?.type === "measure" &&
          first.unit === second.unit
        ? first.unit
        : ""
  return {
    type: "measure",
    position: shape.position ?? first.position,
    value,
    unit,
  }
}
