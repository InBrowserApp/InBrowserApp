import type { Language } from "@workspace/ocr-models/languages"
import { withOcrWorker } from "@workspace/ocr-models/worker"

import { readGrid } from "./core/grid"
import { buildTable } from "./core/table"

export async function recognizeTable(
  image: File,
  language: Language,
  signal: AbortSignal,
  onProgress: (progress: number) => void
) {
  const bitmap = await createImageBitmap(image)
  const canvas = document.createElement("canvas")
  canvas.width = bitmap.width
  canvas.height = bitmap.height
  const context = canvas.getContext("2d", { alpha: false })!
  try {
    context.fillStyle = "white"
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(bitmap, 0, 0)
  } finally {
    bitmap.close()
  }

  signal.throwIfAborted()
  const grid = readGrid(context.getImageData(0, 0, canvas.width, canvas.height))
  const { data } = await withOcrWorker(
    language,
    language !== "eng",
    signal,
    onProgress,
    (worker) => worker.recognize(canvas, {}, { blocks: true, text: false })
  )

  const lines =
    data.blocks?.flatMap(({ paragraphs }) =>
      paragraphs.flatMap(({ lines }) => lines)
    ) ?? []
  const words = lines.flatMap(({ words }) =>
    words.flatMap(({ text, bbox }) =>
      text.trim()
        ? [
            {
              text: text.trim(),
              left: bbox.x0,
              right: bbox.x1,
              top: bbox.y0,
              bottom: bbox.y1,
            },
          ]
        : []
    )
  )

  // Long OCR baselines give more reliable slopes than short words. Use the
  // horizontal baselines to align word centers before grouping them into rows.
  let run = 0
  let rise = 0
  for (const { baseline } of lines) {
    const width = baseline.x1 - baseline.x0
    const height = baseline.y1 - baseline.y0
    if (width <= Math.abs(height)) continue
    run += width
    rise += height
  }
  return buildTable(words, grid, run ? rise / run : 0)
}
