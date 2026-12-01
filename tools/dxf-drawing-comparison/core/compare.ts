import { emptyBounds, include } from "@workspace/dxf-drawing/vector"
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

function outline({ type, vertices }: Mark) {
  const path = vertices
    .map(([x, y], index) => `${index ? "L" : "M"}${x} ${-y}`)
    .join("")
  return path + (type === "TRIANGLE" ? "Z" : type === "POINT" ? "h0" : "")
}

function paths(): OverlayPaths {
  return { POINT: "", POLYLINE: "", TRIANGLE: "" }
}

export function compareDrawings(original: Drawing, revised: Drawing) {
  const hasUnits = original.millimetersPerUnit && revised.millimetersPerUnit
  const before = marks(original, hasUnits ? original.millimetersPerUnit! : 1)
  const after = marks(revised, hasUnits ? revised.millimetersPerUnit! : 1)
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

  function keyed(version: Mark[]) {
    return new Map(
      version.map((mark) => {
        const vertices = mark.vertices.map(
          ([x, y]) =>
            `${Math.round((x - bounds.x1) / tolerance)},${Math.round((y - bounds.y1) / tolerance)}`
        )
        const id = JSON.stringify([
          mark.type,
          mark.layer,
          mark.color,
          vertices.sort(),
        ])
        return [id, mark]
      })
    )
  }

  const originalById = keyed(before)
  const revisedById = keyed(after)
  const groups = { unchanged: paths(), added: paths(), removed: paths() }
  const changes = new Map<string, LayerDelta>()

  function record(kind: OverlayKind, mark: Mark) {
    groups[kind][mark.type] += outline(mark)
    if (kind === "unchanged") return
    const layer = changes.get(mark.layer) ?? {
      name: mark.layer,
      added: 0,
      removed: 0,
    }
    layer[kind]++
    changes.set(layer.name, layer)
  }

  for (const [key, mark] of originalById) {
    record(revisedById.has(key) ? "unchanged" : "removed", mark)
  }
  for (const [key, mark] of revisedById) {
    if (!originalById.has(key)) record("added", mark)
  }
  const layers = [...changes.values()].sort((a, b) =>
    a.name.localeCompare(b.name)
  )
  return { viewBox, groups, layers } satisfies Comparison
}
