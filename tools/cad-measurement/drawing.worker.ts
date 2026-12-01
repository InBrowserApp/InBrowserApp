import { drawingFonts } from "@workspace/dxf-drawing/fonts"
import {
  readDrawingGeometry,
  vectorDrawing,
} from "@workspace/dxf-drawing/reader"
import { exportSvg } from "@workspace/dxf-drawing/vector"
import type { DrawingResult } from "./worker"

self.onmessage = async ({
  data,
}: MessageEvent<{ file: File; lang: string }>) => {
  try {
    const geometry = await readDrawingGeometry(
      data.file,
      await drawingFonts(data.lang)
    )
    const plot = exportSvg(vectorDrawing(geometry))
    if (!plot) {
      self.postMessage({ kind: "empty" } satisfies DrawingResult)
      return
    }

    const coordinates: number[] = []
    for (const { vertices } of geometry.readPrimitives({ visibleOnly: true })) {
      for (const [x, y] of vertices) coordinates.push(x, -y)
    }
    const vertices = Float64Array.from(coordinates)
    const result = {
      kind: "ready",
      drawing: {
        artwork: plot.svg,
        viewBox: plot.viewBox,
        vertices,
        millimetersPerUnit: geometry.millimetersPerUnit,
      },
    } satisfies DrawingResult
    self.postMessage(result, { transfer: [vertices.buffer] })
  } catch (error) {
    self.postMessage(
      error instanceof Error && error.cause === "binary"
        ? ({ kind: "binary" } satisfies DrawingResult)
        : null
    )
  }
}
