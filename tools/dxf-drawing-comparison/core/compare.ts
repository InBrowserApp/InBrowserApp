import {
  emptyBounds,
  include,
  primitivePath,
} from "@workspace/dxf-drawing/vector"
import type { DrawingPrimitive } from "@workspace/dxf-drawing/reader"

export type OverlayKind = "unchanged" | "added" | "removed"
type Point = [number, number]
type Mark = {
  type: DrawingPrimitive["type"]
  layer: string
  color: number
  vertices: Point[]
}

type Drawing = {
  primitives: Iterable<DrawingPrimitive>
  millimetersPerUnit?: number
}

type OverlayPaths = Record<Mark["type"], string>
type LayerDelta = { name: string; added: number; removed: number }

export type Comparison = {
  viewBox: [number, number, number, number]
  groups: Record<OverlayKind, OverlayPaths>
  layers: LayerDelta[]
}

function marks(drawing: Drawing, scale: number): Mark[] {
  const result: Mark[] = []
  for (const primitive of drawing.primitives) {
    const { type, color } = primitive
    const layer = primitive.layer ?? "0"
    const vertices = primitive.vertices.map(([x, y]): Point => [
      x * scale,
      y * scale,
    ])
    if (type === "POLYLINE") {
      for (let index = 1; index < vertices.length; index++) {
        result.push({
          type,
          color,
          layer,
          vertices: [vertices[index - 1]!, vertices[index]!],
        })
      }
    } else {
      result.push({ type, color, layer, vertices })
    }
  }
  return result
}

function indexMarks(version: Mark[], origin: Point, tolerance: number) {
  const buckets = new Map<string, Mark[]>()
  const unique: Mark[] = []

  function position(mark: Mark) {
    const center = mark.vertices.reduce(
      ([x, y], [nextX, nextY]): Point => [
        x + (nextX - origin[0]),
        y + (nextY - origin[1]),
      ],
      [0, 0]
    )
    const size = mark.vertices.length * tolerance
    const [x, y] = center.map((coordinate) =>
      Math.floor(coordinate / size)
    ) as Point
    return { x, y, group: JSON.stringify([mark.type, mark.layer, mark.color]) }
  }

  function find(mark: Mark, { x, y, group } = position(mark)) {
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const candidates = buckets.get(`${group}:${x + dx},${y + dy}`)
        if (
          candidates?.some((candidate) =>
            mark.vertices.every(([x1, y1]) =>
              candidate.vertices.some(
                ([x2, y2]) =>
                  Math.abs(x1 - x2) <= tolerance &&
                  Math.abs(y1 - y2) <= tolerance
              )
            )
          )
        )
          return true
      }
    }
    return false
  }

  for (const mark of version) {
    const location = position(mark)
    if (find(mark, location)) continue
    const key = `${location.group}:${location.x},${location.y}`
    const list = buckets.get(key)
    if (list) list.push(mark)
    else buckets.set(key, [mark])
    unique.push(mark)
  }

  return { unique, find }
}

function paths(): OverlayPaths {
  return { POINT: "", POLYLINE: "", TRIANGLE: "" }
}

export function compareDrawings(original: Drawing, revised: Drawing) {
  const oldUnit = original.millimetersPerUnit
  const newUnit = revised.millimetersPerUnit
  const [beforeScale, afterScale]: [number, number] =
    oldUnit && newUnit ? [oldUnit, newUnit] : [1, 1]
  const before = marks(original, beforeScale)
  const after = marks(revised, afterScale)
  if (!before.length && !after.length) return

  const bounds = emptyBounds()
  for (const version of [before, after]) {
    for (const mark of version) {
      for (const [x, y] of mark.vertices) include(bounds, x, y)
    }
  }
  const width = bounds.x2 - bounds.x1
  const height = bounds.y2 - bounds.y1
  const span = Math.max(width, height) || 1
  const margin = span * 0.05
  // Relative coordinates keep matching stable at large model-space origins.
  // SceneReader's vertices come from float32 rendering buffers.
  const tolerance = span * 2e-7
  const viewBox: Comparison["viewBox"] = [
    bounds.x1 - margin,
    -bounds.y2 - margin,
    width + 2 * margin,
    height + 2 * margin,
  ]

  const origin: Point = [bounds.x1, bounds.y1]
  const originalIndex = indexMarks(before, origin, tolerance)
  const revisedIndex = indexMarks(after, origin, tolerance)
  const groups = { unchanged: paths(), added: paths(), removed: paths() }
  const changes = new Map<string, LayerDelta>()
  const lineEnds: Partial<Record<OverlayKind, Point>> = {}

  function record(kind: OverlayKind, mark: Mark) {
    let path = primitivePath(mark)
    if (mark.type === "POLYLINE") {
      const [start, end] = mark.vertices as [Point, Point]
      const previous = lineEnds[kind]
      if (previous?.[0] === start[0] && previous[1] === start[1]) {
        path = `L${end[0]} ${-end[1]}`
      }
      lineEnds[kind] = end
    }
    groups[kind][mark.type] += path
    if (kind === "unchanged") return
    const layer = changes.get(mark.layer) ?? {
      name: mark.layer,
      added: 0,
      removed: 0,
    }
    layer[kind]++
    changes.set(layer.name, layer)
  }

  for (const mark of originalIndex.unique) {
    record(revisedIndex.find(mark) ? "unchanged" : "removed", mark)
  }
  for (const mark of revisedIndex.unique) {
    if (!originalIndex.find(mark)) record("added", mark)
  }
  const layers = [...changes.values()].sort((a, b) =>
    a.name.localeCompare(b.name)
  )
  return { viewBox, groups, layers } satisfies Comparison
}
