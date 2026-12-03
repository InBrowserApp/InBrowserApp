import type { Vertex } from "@workspace/svg-drawing/viewport"
import type { CuttingDrawing } from "./read"

type Endpoint = { position: Vertex; edges: number; id: number }
type Segment = readonly [Vertex, Vertex]

const tolerance = 0.001

// A small neighboring-cell search joins endpoints across grid boundaries,
// without merging unrelated endpoints in the same tolerance-sized cell.
function indexEndpoints() {
  const endpoints: Endpoint[] = []
  const cells = new Map<string, Endpoint[]>()
  function locate(position: Vertex) {
    const [x, y] = position
    const col = Math.floor(x / tolerance)
    const row = Math.floor(y / tolerance)
    for (const dx of [-1, 0, 1]) {
      for (const dy of [-1, 0, 1]) {
        for (const entry of cells.get(`${col + dx},${row + dy}`) ?? []) {
          if (
            Math.hypot(entry.position[0] - x, entry.position[1] - y) <=
            tolerance
          )
            return entry
        }
      }
    }
    const name = `${col},${row}`
    const endpoint = { position, edges: 0, id: endpoints.length }
    endpoints.push(endpoint)
    const existing = cells.get(name)
    if (existing) existing.push(endpoint)
    else cells.set(name, [endpoint])
    return endpoint
  }
  return { endpoints, locate }
}

export function inspectDrawing(drawing: CuttingDrawing, override?: number) {
  const scale = drawing.millimetersPerUnit ?? override ?? 1
  const { locate, endpoints } = indexEndpoints()
  const edges = new Set<string>()
  const duplicates: Segment[] = []
  const bounds = {
    minX: Infinity,
    minY: Infinity,
    maxX: -Infinity,
    maxY: -Infinity,
  }
  let length = 0

  const paths = drawing.paths.map((source) => {
    const path = source.map(([x, y]): Vertex => [x * scale, y * scale])
    for (const [index, point] of path.entries()) {
      const [x, y] = point
      bounds.minX = Math.min(bounds.minX, x)
      bounds.minY = Math.min(bounds.minY, y)
      bounds.maxX = Math.max(bounds.maxX, x)
      bounds.maxY = Math.max(bounds.maxY, y)
      if (!index) continue
      const previous = path[index - 1]!
      length += Math.hypot(x - previous[0], y - previous[1])
      const a = locate(previous)
      const b = locate(point)
      if (a === b) continue
      const key = a.id < b.id ? `${a.id},${b.id}` : `${b.id},${a.id}`
      if (edges.has(key)) duplicates.push([previous, point])
      else {
        edges.add(key)
        a.edges++
        b.edges++
      }
    }
    return path
  })

  return {
    paths,
    bounds,
    width: bounds.maxX - bounds.minX,
    height: bounds.maxY - bounds.minY,
    length,
    duplicates,
    openEnds: endpoints
      .filter(({ edges }) => edges === 1)
      .map(({ position }) => position),
  }
}
