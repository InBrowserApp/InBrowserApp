import { drawingFonts } from "@workspace/dxf-drawing/fonts"
import {
  drawingColor,
  readDrawingGeometry,
} from "@workspace/dxf-drawing/reader"
import {
  emptyBounds,
  include,
  primitivePath,
} from "@workspace/dxf-drawing/vector"
import type { CadDrawing, CadPath, DrawingResult } from "./worker"

self.onmessage = async ({
  data,
}: MessageEvent<{ file: File; lang: string }>) => {
  try {
    const geometry = await readDrawingGeometry(
      data.file,
      await drawingFonts(data.lang)
    )
    const { x: originX, y: originY } = geometry.origin
    const bounds = emptyBounds()
    const groups = new Map<string, CadPath>()
    const coordinates: number[] = []

    for (const primitive of geometry.readPrimitives({ visibleOnly: true })) {
      // The SVG viewport uses local coordinates so points keep their precision
      // even when a drawing sits at a large survey coordinate.
      const vertices = primitive.vertices.map(([x, y]): [number, number] => [
        x - originX,
        y - originY,
      ])
      for (const [x, y] of vertices) {
        coordinates.push(x, -y)
        include(bounds, x, -y)
      }
      const { type } = primitive
      const color = drawingColor(primitive.color)
      const key = `${type}:${color}`
      const shape = primitivePath({ type, vertices })
      const group = groups.get(key)
      if (group) group.path += shape
      else groups.set(key, { type, color, path: shape })
    }

    if (!groups.size) {
      self.postMessage({ kind: "empty" } satisfies DrawingResult)
      return
    }

    const width = bounds.x2 - bounds.x1
    const height = bounds.y2 - bounds.y1
    const margin = (Math.max(width, height) || 1) * 0.05
    const vertices = Float64Array.from(coordinates)
    const drawing: CadDrawing = {
      artwork: [...groups.values()],
      viewBox: [
        bounds.x1 - margin,
        bounds.y1 - margin,
        width + 2 * margin,
        height + 2 * margin,
      ],
      vertices,
      millimetersPerUnit: geometry.millimetersPerUnit,
    }
    self.postMessage({ kind: "ready", drawing } satisfies DrawingResult, {
      transfer: [vertices.buffer],
    })
  } catch (error) {
    self.postMessage(
      error instanceof Error && error.cause === "binary"
        ? ({ kind: "binary" } satisfies DrawingResult)
        : null
    )
  }
}
