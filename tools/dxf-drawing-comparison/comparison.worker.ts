import { drawingFonts } from "@workspace/dxf-drawing/fonts"
import { readDrawingGeometry } from "@workspace/dxf-drawing/reader"
import { compareDrawings } from "./core/compare"
import type { ComparisonRequest, ComparisonResponse, Side } from "./worker"

self.onmessage = async ({ data }: MessageEvent<ComparisonRequest>) => {
  function finish(output: ComparisonResponse) {
    self.postMessage(output)
  }

  let side: Side | undefined
  try {
    const fonts = await drawingFonts(data.lang)
    side = "before"
    const before = await readDrawingGeometry(data.before, fonts)
    side = "after"
    const after = await readDrawingGeometry(data.after, fonts)
    side = undefined
    const result = compareDrawings(
      {
        primitives: before.readPrimitives({ visibleOnly: true }),
        millimetersPerUnit: before.millimetersPerUnit,
      },
      {
        primitives: after.readPrimitives({ visibleOnly: true }),
        millimetersPerUnit: after.millimetersPerUnit,
      }
    )
    finish(result ? { kind: "ready", result } : { kind: "empty" })
  } catch (error) {
    if (!side) {
      finish({ kind: "compareFailed" })
      return
    }
    finish({
      kind: "rejected",
      side,
      reason:
        error instanceof Error && error.cause === "binary"
          ? "binary"
          : "failed",
    })
  }
}
