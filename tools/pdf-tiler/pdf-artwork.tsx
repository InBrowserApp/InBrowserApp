import { useEffect, useRef, useState } from "react"
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist"

export function PdfArtwork({
  file,
  pageNumber,
}: {
  file: File
  pageNumber: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null)

  useEffect(() => {
    let task: PDFDocumentLoadingTask | undefined
    let disposed = false
    setPdf(null)

    async function load() {
      const [{ openPdfDocument }, buffer] = await Promise.all([
        import("@workspace/pdf-reader/document"),
        file.arrayBuffer(),
      ])
      if (disposed) return
      task = openPdfDocument(new Uint8Array(buffer))
      const document = await task.promise
      if (!disposed) setPdf(document)
    }

    // Geometry still provides an assembly preview if artwork can't be rendered.
    void load().catch(() => {})
    return () => {
      disposed = true
      void task?.destroy().catch(() => {})
    }
  }, [file])

  useEffect(() => {
    if (!pdf) return
    const canvas = canvasRef.current!
    const controller = new AbortController()

    async function render() {
      const [page, { AnnotationMode }] = await Promise.all([
        pdf!.getPage(pageNumber),
        import("pdfjs-dist"),
      ])
      if (controller.signal.aborted) return
      const { width, height } = page.getViewport({ scale: 1 })
      const viewport = page.getViewport({
        scale: 1000 / Math.max(width, height),
      })
      canvas.width = Math.ceil(viewport.width)
      canvas.height = Math.ceil(viewport.height)
      const task = page.render({
        canvas,
        viewport,
        annotationMode: AnnotationMode.DISABLE,
        intent: "print",
      })
      controller.signal.addEventListener("abort", () => task.cancel(), {
        once: true,
      })
      await task.promise
    }

    void render().catch(() => {})
    return () => controller.abort()
  }, [pdf, pageNumber])

  return <canvas key={pageNumber} ref={canvasRef} className="block size-full" />
}
