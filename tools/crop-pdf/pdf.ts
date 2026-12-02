import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist"
import {
  cropRectangle,
  toPdfBox,
  visibleContent,
  type Rectangle,
  type Settings,
} from "./core/geometry"
import { InvalidMargins } from "./types"

export async function openDocument(file: File, signal: AbortSignal) {
  const [{ openPdfDocument }, buffer] = await Promise.all([
    import("@workspace/pdf-reader/document"),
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

async function inspect(page: PDFPageProxy, signal: AbortSignal) {
  signal.throwIfAborted()
  const view = page.getViewport({ scale: 1 })
  const scale = Math.min(2, 1200 / Math.max(view.width, view.height))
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
  })
  const cancel = () => task.cancel()
  signal.addEventListener("abort", cancel, { once: true })
  try {
    await task.promise
    signal.throwIfAborted()
    const found = visibleContent(
      canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height)
    )
    const content = found && {
      x: found.x * horizontal,
      y: found.y * vertical,
      width: found.width * horizontal,
      height: found.height * vertical,
    }
    return { canvas, view, content }
  } finally {
    signal.removeEventListener("abort", cancel)
    page.cleanup()
  }
}

export async function previewPage(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  signal: AbortSignal
) {
  return inspect(await pdf.getPage(pageNumber), signal)
}

export type Preview = Awaited<ReturnType<typeof previewPage>>

export async function cropPdf(
  file: File,
  reader: PDFDocumentProxy,
  settings: Settings,
  pageNumber: number | undefined,
  cached: { pageNumber: number; preview: Preview },
  signal: AbortSignal,
  progress: (page: number, total: number) => void
) {
  const boxes = new Map<number, Rectangle>()
  const first = pageNumber ?? 1
  const last = pageNumber ?? reader.numPages
  const total = last - first + 1
  for (let number = first; number <= last; number++) {
    signal.throwIfAborted()
    progress(number - first + 1, total)
    const page = await reader.getPage(number)
    const preview =
      number === cached.pageNumber
        ? cached.preview
        : settings.mode === "auto"
          ? await inspect(page, signal)
          : undefined
    const view = preview?.view ?? page.getViewport({ scale: 1 })
    const box = cropRectangle(view, settings, preview?.content)
    if (!box) throw new InvalidMargins(number)
    if (preview && preview !== cached.preview) {
      preview.canvas.width = preview.canvas.height = 0
    }
    if (
      box.x ||
      box.y ||
      box.width !== view.width ||
      box.height !== view.height
    ) {
      boxes.set(number, toPdfBox(view, box))
    }
  }
  signal.throwIfAborted()
  if (!boxes.size) return file
  const [{ PDFDocument }, buffer] = await Promise.all([
    import("pdf-lib"),
    file.arrayBuffer(),
  ])
  signal.throwIfAborted()
  const document = await PDFDocument.load(buffer, { updateMetadata: false })
  for (const [number, { x, y, width, height }] of boxes) {
    document.getPage(number - 1).setCropBox(x, y, width, height)
  }
  const bytes = await document.save()
  signal.throwIfAborted()
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" })
}
