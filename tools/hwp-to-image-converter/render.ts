import type { Document } from "@tool/hwp-viewer/document"
import { formats, type Render } from "@tool/pptx-to-image-converter/page-export"

export function renderPage(source: Document): Render {
  return async (number, format, scale, signal) => {
    const page = await source.page(number - 1)
    signal.throwIfAborted()
    if (page.limited) throw new Error("Unsupported content")
    const url = URL.createObjectURL(
      new Blob([page.svg], { type: "image/svg+xml" })
    )
    try {
      const image = new Image()
      image.src = url
      await image.decode()
      signal.throwIfAborted()
      const canvas = document.createElement("canvas")
      canvas.width = Math.round(page.width * scale)
      canvas.height = Math.round(page.height * scale)
      const context = canvas.getContext("2d")
      if (!context) throw new Error("Canvas unavailable")
      context.fillStyle = "white"
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      const type = formats[format]
      return new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (blob) => {
            if (blob?.type === type) resolve(blob)
            else reject(new Error("Image encoding failed"))
          },
          type,
          0.94
        )
      })
    } finally {
      URL.revokeObjectURL(url)
    }
  }
}
