import { withLoadedPdf } from "@workspace/pdf-reader/conversion"
import { openPdfDocument } from "@workspace/pdf-reader/document"
import {
  AnnotationMode,
  PasswordException,
  type PDFPageProxy,
} from "pdfjs-dist"
import PptxGenJS from "pptxgenjs"
import { fit, slideSize, jpegSize } from "./core/deck"
import {
  ConversionError,
  limit,
  type Layout,
  type Progress,
  type Result,
} from "./types"

async function render(
  page: PDFPageProxy,
  canvas: HTMLCanvasElement,
  signal: AbortSignal
) {
  const base = page.getViewport({ scale: 1 })
  const viewport = page.getViewport({
    scale: 1920 / Math.max(base.width, base.height),
  })
  canvas.width = Math.max(1, Math.round(viewport.width))
  canvas.height = Math.max(1, Math.round(viewport.height))
  const task = page.render({
    canvas,
    viewport,
    annotationMode: AnnotationMode.ENABLE,
    background: "white",
  })
  const cancel = () => task.cancel()
  signal.addEventListener("abort", cancel, { once: true })
  try {
    await task.promise
    signal.throwIfAborted()
    const data = canvas.toDataURL("image/jpeg", 0.94)
    if (!data.startsWith("data:image/jpeg;base64,"))
      throw new Error("JPEG encoding failed")
    return data
  } finally {
    signal.removeEventListener("abort", cancel)
  }
}
export async function convert(
  file: File,
  layout: Layout,
  signal: AbortSignal,
  progress: (p: Progress) => void,
  slideLabel: (page: number, total: number) => string
): Promise<Result> {
  const bytes = new Uint8Array(await file.arrayBuffer())
  signal.throwIfAborted()
  return withLoadedPdf(openPdfDocument(bytes), signal, async (pdf, wait) => {
    const total = pdf.numPages
    if (!total) throw new ConversionError("invalid")
    if (total > 100) throw new ConversionError("limit")
    const pages: { data: string; width: number; height: number }[] = []
    const canvas = document.createElement("canvas")
    let size = 0

    try {
      for (let index = 1; index <= total; index++) {
        signal.throwIfAborted()
        progress({ page: index, total })
        let page: PDFPageProxy | undefined
        try {
          page = await wait(pdf.getPage(index))
          signal.throwIfAborted()
          const data = await render(page, canvas, signal)

          size += jpegSize(data)
          if (size > limit) throw new ConversionError("limit")
          pages.push({ data, width: canvas.width, height: canvas.height })
        } catch (error) {
          signal.throwIfAborted()
          if (error instanceof ConversionError) throw error
          throw new ConversionError("pageError", index)
        } finally {
          page?.cleanup()
        }
      }
    } finally {
      canvas.width = 0
      canvas.height = 0
    }
    return pages
  })
    .catch((error: unknown) => {
      if (error instanceof PasswordException)
        throw new ConversionError("encrypted")
      throw error
    })
    .then(async (pages) => {
      signal.throwIfAborted()
      progress("saving")
      const pptx = new PptxGenJS()
      const first = pages[0]!
      const slide = slideSize(layout, first.width / first.height)
      pptx.defineLayout({ name: "PDF", ...slide })
      pptx.layout = "PDF"
      for (const [index, { data, width, height }] of pages.entries()) {
        pptx.addSlide().addImage({
          data,
          altText: slideLabel(index + 1, pages.length),
          ...fit(slide, width, height),
        })
      }
      const blob = (await pptx.write({ outputType: "blob" })) as Blob
      signal.throwIfAborted()
      return {
        file: blob,
        images: pages.map((p) => p.data),
        ratio: slide.width / slide.height,
      }
    })
}
