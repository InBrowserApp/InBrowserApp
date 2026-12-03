import { prepareZXingModule, readBarcodes } from "zxing-wasm/reader"
// oxlint-disable-next-line import/default -- Vite supplies the URL export.
import wasmUrl from "zxing-wasm/reader/zxing_reader.wasm?url"
import { scanRows } from "./core/results"
import type { Code, Row } from "./core/results"

const overrides = { locateFile: () => wasmUrl }

export async function loadScanner() {
  await prepareZXingModule({ overrides, fireImmediately: true })
}

async function decode(canvas: HTMLCanvasElement): Promise<Code[]> {
  const context = canvas.getContext("2d")!
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height)
  const results = await readBarcodes(pixels, { textMode: "Plain" })
  return results.map(({ format, text }) => ({ format, text }))
}

// Bound canvas allocation on mobile while retaining detail in label photos.
function rasterScale(width: number, height: number, scale: number) {
  return Math.min(
    scale,
    4096 / Math.max(width, height),
    Math.sqrt(8_000_000 / (width * height))
  )
}

async function scanImage(file: File) {
  const bitmap = await createImageBitmap(file)
  const canvas = document.createElement("canvas")
  const scale = rasterScale(bitmap.width, bitmap.height, 1)
  canvas.width = Math.max(1, Math.round(bitmap.width * scale))
  canvas.height = Math.max(1, Math.round(bitmap.height * scale))

  try {
    const context = canvas.getContext("2d", { alpha: false })!
    context.fillStyle = "#fff"
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    return await decode(canvas)
  } finally {
    bitmap.close()
    canvas.width = 0
  }
}

async function* scanPdf(
  file: File,
  signal: AbortSignal
): AsyncGenerator<Row[]> {
  const { openPdfDocument } = await import("@workspace/pdf-reader/document")
  const bytes = await file.arrayBuffer()
  signal.throwIfAborted()
  const task = openPdfDocument(new Uint8Array(bytes))
  let destroying: Promise<void> | undefined
  const stop = () => {
    destroying ??= task.destroy()
    void destroying.catch(() => {})
  }
  signal.addEventListener("abort", stop, { once: true })
  try {
    const pdf = await task.promise
    for (let page = 1; page <= pdf.numPages && !signal.aborted; page++) {
      const source = { filename: file.name, page }
      const canvas = document.createElement("canvas")
      let rows: Row[]
      try {
        const pdfPage = await pdf.getPage(page)
        const size = pdfPage.getViewport({ scale: 1 })
        const viewport = pdfPage.getViewport({
          scale: rasterScale(size.width, size.height, 3),
        })
        canvas.width = Math.max(1, Math.ceil(viewport.width))
        canvas.height = Math.max(1, Math.ceil(viewport.height))
        try {
          await pdfPage.render({ canvas, viewport }).promise
          rows = scanRows(source, await decode(canvas))
        } finally {
          pdfPage.cleanup()
        }
      } catch {
        rows = [{ ...source, status: "failed" }]
      } finally {
        canvas.width = 0
      }
      if (!signal.aborted) yield rows
    }
  } finally {
    signal.removeEventListener("abort", stop)
    await (destroying ?? task.destroy())
  }
}

export async function* scanFile(
  file: File,
  signal: AbortSignal
): AsyncGenerator<Row[]> {
  const source = { filename: file.name, page: null }
  try {
    if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
      yield* scanPdf(file, signal)
    } else {
      const codes = await scanImage(file)
      if (!signal.aborted) yield scanRows(source, codes)
    }
  } catch {
    if (!signal.aborted) yield [{ ...source, status: "failed" }]
  }
}
