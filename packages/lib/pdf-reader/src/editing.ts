import type { PDFPageProxy } from "pdfjs-dist"

export async function openEditablePdf(file: File, signal: AbortSignal) {
  const [{ openPdfDocument }, buffer] = await Promise.all([
    import("./document"),
    file.arrayBuffer(),
  ])
  signal.throwIfAborted()
  const task = openPdfDocument(new Uint8Array(buffer))
  const close = () => void task.destroy().catch(() => {})
  signal.addEventListener("abort", close, { once: true })
  try {
    const pdf = await task.promise
    if (!pdf.numPages || (await pdf.getPermissions()) !== null) {
      throw new Error("Expected an unlocked PDF with pages")
    }
    return pdf
  } catch (error) {
    signal.removeEventListener("abort", close)
    if (!signal.aborted) close()
    throw error
  }
}

export async function renderEditablePage(
  page: PDFPageProxy,
  signal: AbortSignal,
  {
    maxEdge = 1200,
    intent = "display",
  }: { maxEdge?: number; intent?: "display" | "print" } = {}
) {
  signal.throwIfAborted()
  const view = page.getViewport({ scale: 1 })
  const scale = Math.min(2, maxEdge / Math.max(view.width, view.height))
  const canvas = document.createElement("canvas")
  canvas.width = Math.max(1, Math.round(view.width * scale))
  canvas.height = Math.max(1, Math.round(view.height * scale))
  const horizontal = view.width / canvas.width
  const vertical = view.height / canvas.height
  const task = page.render({
    canvas,
    viewport: view,
    transform: [1 / horizontal, 0, 0, 1 / vertical, 0, 0],
    background: "#fff",
    intent,
  })
  const cancel = () => task.cancel()
  signal.addEventListener("abort", cancel, { once: true })
  try {
    await task.promise
    signal.throwIfAborted()
    return { canvas, view }
  } finally {
    signal.removeEventListener("abort", cancel)
    page.cleanup()
  }
}
