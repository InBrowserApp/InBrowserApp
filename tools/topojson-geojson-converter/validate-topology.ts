import type {
  GeometryObject,
  Properties,
  Topology,
} from "topojson-specification"

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function position(value: unknown, integerXY: boolean): value is number[] {
  return (
    Array.isArray(value) &&
    value.length >= 2 &&
    value.every(Number.isFinite) &&
    (!integerXY || (Number.isInteger(value[0]) && Number.isInteger(value[1])))
  )
}

export function validateTransform(value: unknown) {
  if (value === undefined) return
  if (
    !isRecord(value) ||
    !position(value.scale, false) ||
    !position(value.translate, false) ||
    value.scale.length !== 2 ||
    value.translate.length !== 2
  )
    throw new Error("Invalid TopoJSON transform")
}

function samePosition(a: number[], b: number[]) {
  return a.length === b.length && a.every((value, index) => value === b[index])
}

export function geometryValidator(topology: Topology) {
  const quantized = Boolean(topology.transform)
  const arcs = new Map<
    number,
    { start: number[]; end: number[]; length: number }
  >()

  function endpoints(index: number) {
    const cached = arcs.get(index)
    if (cached) return cached
    const arc = topology.arcs[index]
    if (
      !Array.isArray(arc) ||
      arc.length < 2 ||
      !arc.every((point) => position(point, quantized))
    )
      throw new Error("Invalid TopoJSON arc")

    const start = arc[0]!
    let end = arc.at(-1)!
    if (quantized) {
      let x = 0,
        y = 0
      for (const point of arc) {
        x += point[0]!
        y += point[1]!
      }
      end = [x, y, ...end.slice(2)]
    }
    const result = { start, end, length: arc.length }
    arcs.set(index, result)
    return result
  }

  function path(value: unknown, closed = false) {
    if (!Array.isArray(value) || !value.length)
      throw new Error("Missing TopoJSON arc references")
    let first: number[] | undefined
    let previous: number[] | undefined
    let length = 1
    for (const reference of value) {
      if (!Number.isSafeInteger(reference))
        throw new Error("Invalid TopoJSON arc reference")
      const reverse = reference < 0
      const {
        start,
        end,
        length: points,
      } = endpoints(reverse ? -reference - 1 : reference)
      const head = reverse ? end : start
      const tail = reverse ? start : end
      if (previous && !samePosition(previous, head))
        throw new Error("Disconnected TopoJSON path")
      first ??= head
      previous = tail
      length += points - 1
    }
    // Quantization can collapse a ring. The decoder pads its closed path.
    if (
      closed &&
      ((!quantized && length < 4) || !samePosition(first!, previous!))
    )
      throw new Error("Invalid TopoJSON ring")
  }

  function paths(value: unknown, check: (item: unknown) => void) {
    if (!Array.isArray(value)) throw new Error("Invalid TopoJSON paths")
    value.forEach(check)
  }

  return function geometry(object: GeometryObject<Properties>) {
    if (!isRecord(object)) throw new Error("Invalid TopoJSON geometry")
    switch (object.type) {
      case "Point":
        if (!position(object.coordinates, quantized))
          throw new Error("Invalid TopoJSON position")
        return
      case "MultiPoint":
        if (
          !Array.isArray(object.coordinates) ||
          !object.coordinates.every((point) => position(point, quantized))
        )
          throw new Error("Invalid TopoJSON positions")
        return
      case "LineString":
        path(object.arcs)
        return
      case "MultiLineString":
        paths(object.arcs, (line) => path(line))
        return
      case "Polygon":
        paths(object.arcs, (ring) => path(ring, true))
        return
      case "MultiPolygon":
        paths(object.arcs, (polygon) =>
          paths(polygon, (ring) => path(ring, true))
        )
        return
      case "GeometryCollection":
        object.geometries.forEach(geometry)
        return
      case null:
        return
      default:
        throw new Error("Unknown TopoJSON geometry type")
    }
  }
}
