import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist"
import { renderEditablePage } from "@workspace/pdf-reader/editing"
import {
  cropRectangle,
  toPdfBox,
  visibleContent,
  type Rectangle,
  type Settings,
} from "./core/geometry"
import { InvalidMargins } from "./types"

export { openEditablePdf as openDocument } from "@workspace/pdf-reader/editing"

async function inspect(page: PDFPageProxy, signal: AbortSignal) {
  const { canvas, view } = await renderEditablePage(page, signal)
  const horizontal = view.width / canvas.width
  const vertical = view.height / canvas.height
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
