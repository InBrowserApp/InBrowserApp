import { svgForHtml, type Dimensions } from "./core/document"

export async function renderPng(source: string, size: Dimensions) {
  const image = new Image()
  // Keep the SVG in the browser’s restricted image context.
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgForHtml(source, size))}`
  await image.decode()

  const canvas = document.createElement("canvas")
  canvas.width = size.width
  canvas.height = size.height
  try {
    const context = canvas.getContext("2d")
    if (!context) throw new Error("Canvas is unavailable.")
    context.drawImage(image, 0, 0)
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((result) => {
        if (result) resolve(result)
        else reject(new Error("Could not encode the PNG."))
      }, "image/png")
    })
  } finally {
    canvas.width = canvas.height = 0
  }
}
