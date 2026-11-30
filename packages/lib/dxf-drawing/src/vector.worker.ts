import { drawingFonts } from "./fonts"
import { readVectorDrawing } from "./reader"
import type { DrawingResult } from "./worker"

self.onmessage = async ({
  data,
}: MessageEvent<{ file: File; lang: string }>) => {
  try {
    const drawing = await readVectorDrawing(
      data.file,
      await drawingFonts(data.lang)
    )
    const output: DrawingResult = drawing.layers.length
      ? { kind: "ready", drawing }
      : { kind: "empty" }
    self.postMessage(output)
  } catch (error) {
    self.postMessage(
      error instanceof Error && error.cause === "binary"
        ? { kind: "binary" }
        : null
    )
  }
}
