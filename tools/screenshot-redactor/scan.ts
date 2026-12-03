import type { Language } from "@workspace/ocr-models/languages"
import { withOcrWorker } from "@workspace/ocr-models/worker"
import { detectCovers } from "./detect"
import { screenshotPng } from "./png"
import type { Cover } from "./regions"

type Target = { id: number; file: File }

export async function scanScreenshots(
  targets: readonly Target[],
  language: Language,
  signal: AbortSignal,
  onProgress: (current: number) => void,
  onResult: (id: number, covers: Cover[]) => void
) {
  let current = 0
  let failed = false
  while (current < targets.length) {
    const first = current
    try {
      await withOcrWorker(
        language,
        true,
        signal,
        () => {},
        async (worker) => {
          while (current < targets.length) {
            signal.throwIfAborted()
            const target = targets[current++]!
            onProgress(current)
            // Match the orientation and dimensions of the preview and export.
            const image = await screenshotPng(target.file, []).catch(() => null)
            if (!image) {
              failed = true
              continue
            }
            signal.throwIfAborted()
            const { data } = await worker.recognize(
              image.png,
              {},
              { blocks: true }
            )
            signal.throwIfAborted()
            const lines = (data.blocks ?? []).flatMap((block) =>
              block.paragraphs.flatMap((paragraph) =>
                paragraph.lines.map((line) => line.words)
              )
            )
            onResult(target.id, detectCovers(lines, image.width, image.height))
          }
        }
      )
    } catch (error) {
      // A failed recognition can close the worker. Start a fresh one for the
      // remaining screenshots, but surface a model startup error immediately.
      if (signal.aborted || current === first) throw error
      failed = true
    }
  }
  return failed
}
