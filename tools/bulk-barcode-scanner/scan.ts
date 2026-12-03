import {
  formatToLabel,
  prepareZXingModule,
  purgeZXingModule,
  readBarcodes,
} from "zxing-wasm/reader"
// oxlint-disable-next-line import/default -- Vite supplies the URL export.
import wasmUrl from "zxing-wasm/reader/zxing_reader.wasm?url"
import { scanRows } from "./core/results"
import type { Code, Row } from "./core/results"

const overrides = { locateFile: () => wasmUrl }

export async function loadScanner() {
  try {
    await prepareZXingModule({ overrides, fireImmediately: true })
  } catch (error) {
    purgeZXingModule()
    throw error
  }
}

async function decode(context: CanvasRenderingContext2D): Promise<Code[]> {
  const { canvas } = context
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height)
  const results = await readBarcodes(pixels, {
    textMode: "Plain",
    maxNumberOfSymbols: 0,
  })
  return results.map(({ format, text }) => ({
    format: formatToLabel(format) ?? format,
    text,
  }))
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
    return await decode(context)
  } finally {
    bitmap.close()
    canvas.width = 0
  }
}

async function scanPdf(
  file: File,
  signal: AbortSignal,
  onRows: (rows: Row[]) => void
) {
  const [{ openPdfDocument }, { renderPdfScan, withLoadedPdf }, bytes] =
    await Promise.all([
      import("@workspace/pdf-reader/document"),
      import("@workspace/pdf-reader/conversion"),
      file.arrayBuffer(),
    ])
  signal.throwIfAborted()
  const task = openPdfDocument(new Uint8Array(bytes))
  await withLoadedPdf(task, signal, async (pdf, waitForRead) => {
    const canvas = document.createElement("canvas")
    try {
      for (let page = 1; page <= pdf.numPages; page++) {
        signal.throwIfAborted()
        const source = { filename: file.name, page }
        let rows: Row[]
        try {
          const pdfPage = await waitForRead(pdf.getPage(page))
          try {
            await renderPdfScan(pdfPage, canvas, signal, {
              includeAnnotations: true,
            })
            rows = scanRows(source, await decode(canvas.getContext("2d")!))
          } finally {
            pdfPage.cleanup()
          }
        } catch {
          signal.throwIfAborted()
          rows = [{ ...source, status: "failed" }]
        }
        signal.throwIfAborted()
        onRows(rows)
      }
    } finally {
      canvas.width = 0
    }
  })
}

export async function scanFile(
  file: File,
  signal: AbortSignal,
  onRows: (rows: Row[]) => void
) {
  const source = { filename: file.name, page: null }
  try {
    if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
      await scanPdf(file, signal, onRows)
    } else {
      const codes = await scanImage(file)
      if (!signal.aborted) onRows(scanRows(source, codes))
    }
  } catch {
    if (!signal.aborted) onRows([{ ...source, status: "failed" }])
  }
}
