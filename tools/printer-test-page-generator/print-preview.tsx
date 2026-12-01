import { useEffect, useRef, useState } from "react"

import type English from "./messages/en.json"

export default function PrintPreview({
  bytes,
  messages: m,
}: {
  bytes: Uint8Array<ArrayBuffer>
  messages: typeof English
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<"preparing" | "ready" | "previewFailed">(
    "preparing"
  )

  useEffect(() => {
    const canvas = canvasRef.current!
    let active = true
    let release: (() => void) | undefined
    let cancelRender: (() => void) | undefined

    function close() {
      release?.()
      release = undefined
    }

    async function draw() {
      try {
        const { openPdfDocument } =
          await import("@workspace/pdf-reader/document")
        if (!active) return
        // PDF.js transfers its input to its worker. Keep the original for download.
        const loading = openPdfDocument(bytes.slice())
        release = () => {
          void loading.destroy().catch(() => {})
        }
        const document = await loading.promise
        if (!active) return
        const page = await document.getPage(1)
        if (!active) return
        const viewport = page.getViewport({ scale: 1.25 })
        canvas.width = Math.ceil(viewport.width)
        canvas.height = Math.ceil(viewport.height)
        const render = page.render({ canvas, viewport, background: "#fff" })
        cancelRender = () => render.cancel()
        await render.promise
        if (active) setStatus("ready")
      } catch {
        if (active) setStatus("previewFailed")
      } finally {
        cancelRender = undefined
        close()
      }
    }

    void draw()
    return () => {
      active = false
      cancelRender?.()
      close()
    }
  }, [bytes])

  return (
    <div className="w-full max-w-md">
      {status !== "ready" && (
        <p role="status" className="text-center text-sm text-muted-foreground">
          {m[status]}
        </p>
      )}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={m.preview}
        hidden={status !== "ready"}
        className="h-auto w-full border bg-white shadow-sm"
      />
    </div>
  )
}
