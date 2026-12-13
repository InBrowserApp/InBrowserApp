import { maximumPageZoom } from "@workspace/document-reader"
import type { Document } from "@tool/hwp-viewer/document"
import { formats, type Render } from "@tool/pptx-to-image-converter/page-export"

export function renderPage(source: Document): Render {
  return async (number, format, scale, signal) => {
    const page = await source.page(number - 1)
    signal.throwIfAborted()
    if (page.limited) throw new Error("Unsupported content")
    const width = Math.round(page.width * scale)
    const height = Math.round(page.height * scale)
    if (maximumPageZoom(width, height) < 1) throw new Error("Page too large")
    const canvas = document.createElement("canvas")
    const url = URL.createObjectURL(
      new Blob([page.svg], { type: "image/svg+xml" })
    )
    try {
      const image = new Image()
      image.src = url
      await image.decode()
      signal.throwIfAborted()
      canvas.width = width
      canvas.height = height
      const context = canvas.getContext("2d")
      if (!context) throw new Error("Canvas unavailable")
      context.fillStyle = "white"
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      const type = formats[format]
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, type, 0.94)
      )
      signal.throwIfAborted()
      if (blob?.type !== type) throw new Error("Image encoding failed")
      return blob
    } finally {
      canvas.width = canvas.height = 0
      URL.revokeObjectURL(url)
    }
  }
}
