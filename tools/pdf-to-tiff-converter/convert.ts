import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist"
import { fits, tiff, type Page } from "@tool/image-to-tiff-converter/tiff"

// Feed RGB rows to the native compressor in bounded chunks rather than
// allocating a second full page next to the RGBA canvas.
async function compress(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const { width, height } = canvas
  const ctx = canvas.getContext("2d")!
  const rows = Math.max(1, Math.floor(262144 / width))
  let y = 0
  const raw = new ReadableStream<Uint8Array<ArrayBuffer>>({
    pull(controller) {
      signal.throwIfAborted()
      const count = Math.min(rows, height - y)
      const pixels = ctx.getImageData(0, y, width, count).data
      if (pixels[3] !== 255) throw new Error("Canvas unavailable")
      const rgb = new Uint8Array(count * width * 3)
      for (let i = 0, j = 0; i < pixels.length; i += 4) {
        rgb[j++] = pixels[i]!
        rgb[j++] = pixels[i + 1]!
        rgb[j++] = pixels[i + 2]!
      }
      controller.enqueue(rgb)
      y += count
      if (y === height) controller.close()
    },
  })
  return new Response(
    raw.pipeThrough(new CompressionStream("deflate"), { signal })
  ).blob()
}

async function renderPage(
  page: PDFPageProxy,
  dpi: number,
  signal: AbortSignal
) {
  const viewport = page.getViewport({ scale: dpi / 72 })
  const width = Math.max(1, Math.round(viewport.width)),
    height = Math.max(1, Math.round(viewport.height))
  if (!fits(width, height)) return null
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const task = page.render({
    canvas,
    viewport,
    background: "#fff",
    transform: [width / viewport.width, 0, 0, height / viewport.height, 0, 0],
  })
  const cancel = () => task.cancel()
  signal.addEventListener("abort", cancel, { once: true })
  try {
    await task.promise
    signal.throwIfAborted()
    return { width, height, strip: await compress(canvas, signal) }
  } finally {
    signal.removeEventListener("abort", cancel)
    canvas.width = canvas.height = 0
  }
}
export async function convert(
  pdf: PDFDocumentProxy,
  numbers: number[],
  dpi: number,
  signal: AbortSignal,
  progress: (page: number) => void
) {
  const pages: Page[] = []
  let size = 0
  for (const n of numbers) {
    signal.throwIfAborted()
    progress(pages.length + 1)
    const page = await pdf.getPage(n)
    try {
      signal.throwIfAborted()
      const image = await renderPage(page, dpi, signal)
      if (!image || size + image.strip.size > 128 * 1024 * 1024) return null
      size += image.strip.size
      pages.push(image)
    } finally {
      page.cleanup()
    }
  }
  return tiff(pages, dpi)
}
