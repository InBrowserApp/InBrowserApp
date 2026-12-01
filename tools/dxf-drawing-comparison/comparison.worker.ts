import { drawingFonts } from "@workspace/dxf-drawing/fonts"
import { readDrawingGeometry } from "@workspace/dxf-drawing/reader"
import { compareDrawings } from "./core/compare"
import type { ComparisonRequest, ComparisonResponse, Side } from "./worker"

async function readVisibleDrawing(file: File, fonts: string[]) {
  const drawing = await readDrawingGeometry(file, fonts)
  return {
    primitives: drawing.readPrimitives({ visibleOnly: true }),
    millimetersPerUnit: drawing.millimetersPerUnit,
  }
}

self.onmessage = async ({ data }: MessageEvent<ComparisonRequest>) => {
  function finish(output: ComparisonResponse) {
    self.postMessage(output)
  }

  let side: Side | undefined
  try {
    const fonts = await drawingFonts(data.lang)
    side = "before"
    const before = await readVisibleDrawing(data.before, fonts)
    side = "after"
    const after = await readVisibleDrawing(data.after, fonts)
    side = undefined
    const result = compareDrawings(before, after)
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
