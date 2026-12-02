import type { PDFDocumentProxy } from "pdfjs-dist"
import { readTextBoxes } from "./core/text-boxes"

export async function openPdf(file: File, signal: AbortSignal) {
  const [{ openPdfDocument }, bytes] = await Promise.all([
    import("@workspace/pdf-reader/document"),
    file.arrayBuffer(),
  ])
  signal.throwIfAborted()
  const task = openPdfDocument(new Uint8Array(bytes))
  const destroy = () => {
    void task.destroy().catch(() => {})
  }
  signal.addEventListener("abort", destroy, { once: true })
  try {
    return await task.promise
  } catch (error) {
    signal.removeEventListener("abort", destroy)
    if (!signal.aborted) destroy()
    throw error
  }
}

export async function readPage(
  pdf: PDFDocumentProxy,
  number: number,
  signal: AbortSignal
) {
  const [{ renderPdfScan }, page] = await Promise.all([
    import("@workspace/pdf-reader/conversion"),
    pdf.getPage(number),
  ])
  signal.throwIfAborted()
  const canvas = document.createElement("canvas")
  try {
    const [content, viewport] = await Promise.all([
      page.getTextContent(),
      renderPdfScan(page, canvas, signal),
    ])
    return { canvas, boxes: readTextBoxes(content, viewport) }
  } finally {
    page.cleanup()
  }
}

export type TablePage = Awaited<ReturnType<typeof readPage>>
