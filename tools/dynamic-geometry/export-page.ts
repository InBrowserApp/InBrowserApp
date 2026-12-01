import { download } from "./document"

export type ImageFormat = "svg" | "png" | "jpeg" | "pdf"

function svgBlob(element: SVGSVGElement, width: number, height: number) {
  const copy = element.cloneNode(true) as SVGSVGElement
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg")
  copy.setAttribute("width", String(width))
  copy.setAttribute("height", String(height))
  copy
    .querySelectorAll("[data-hit], [data-cursor]")
    .forEach((hit) => hit.remove())
  copy.style.removeProperty("--geometry-selection")
  return new Blob([copy.outerHTML], { type: "image/svg+xml;charset=utf-8" })
}

async function rasterize(
  svg: Blob,
  type: "image/png" | "image/jpeg",
  width: number,
  height: number
) {
  const url = URL.createObjectURL(svg)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = document.createElement("canvas")
    canvas.width = Math.round(width * 3)
    canvas.height = Math.round(height * 3)
    const context = canvas.getContext("2d")
    if (!context) throw Error()
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(Error())),
        type,
        0.95
      )
    })
  } finally {
    URL.revokeObjectURL(url)
  }
}

export async function exportPage(element: SVGSVGElement, format: ImageFormat) {
  const [, , width, height] = element
    .getAttribute("viewBox")!
    .split(" ")
    .map(Number) as [number, number, number, number]
  const svg = svgBlob(element, width, height)
  if (format === "svg") {
    download("geometry.svg", svg)
    return
  }
  const image = await rasterize(
    svg,
    format === "jpeg" ? "image/jpeg" : "image/png",
    width,
    height
  )
  if (format !== "pdf") {
    download(format === "jpeg" ? "geometry.jpg" : "geometry.png", image)
    return
  }
  const { PDFDocument } = await import("pdf-lib")
  const pdf = await PDFDocument.create()
  const page = pdf.addPage([width, height])
  const embedded = await pdf.embedPng(await image.arrayBuffer())
  page.drawImage(embedded, { x: 0, y: 0, width, height })
  download(
    "geometry.pdf",
    new Blob([new Uint8Array(await pdf.save())], { type: "application/pdf" })
  )
}
