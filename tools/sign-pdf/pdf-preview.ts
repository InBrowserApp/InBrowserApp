import type { PDFDocumentProxy } from "pdfjs-dist"

export async function openDocument(file: File, signal: AbortSignal) {
  const [{ openPdfDocument }, data] = await Promise.all([
    import("@workspace/pdf-reader/document"),
    file.arrayBuffer(),
  ])
  signal.throwIfAborted()
  const task = openPdfDocument(new Uint8Array(data))
  const destroy = () => {
    void task.destroy().catch(() => {})
  }
  signal.addEventListener("abort", destroy, { once: true })
  try {
    const pdf = await task.promise
    if (!pdf.numPages || (await pdf.getPermissions()) !== null) {
      throw new Error("Expected an unencrypted PDF with pages")
    }
    return pdf
  } catch (error) {
    signal.removeEventListener("abort", destroy)
    if (!signal.aborted) destroy()
    throw error
  }
}

export async function renderPage(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  signal: AbortSignal
) {
  const page = await pdf.getPage(pageNumber)
  signal.throwIfAborted()
  const view = page.getViewport({ scale: 1 })
  const scale = Math.min(2, 1600 / Math.max(view.width, view.height))
  const canvas = document.createElement("canvas")
  canvas.width = Math.max(1, Math.round(view.width * scale))
  canvas.height = Math.max(1, Math.round(view.height * scale))
  const task = page.render({
    canvas,
    viewport: view,
    transform: [
      canvas.width / view.width,
      0,
      0,
      canvas.height / view.height,
      0,
      0,
    ],
  })
  const cancel = () => task.cancel()
  signal.addEventListener("abort", cancel, { once: true })
  try {
    await task.promise
    return { canvas, view }
  } finally {
    signal.removeEventListener("abort", cancel)
    page.cleanup()
  }
}
