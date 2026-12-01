import { download } from "./document"

export type ImageFormat = "svg" | "png" | "jpeg" | "pdf"

function cleanSvg(
  element: SVGSVGElement,
  width: number,
  height: number,
  pdf: boolean
) {
  const copy = element.cloneNode(true) as SVGSVGElement
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg")
  copy.setAttribute("width", String(width))
  copy.setAttribute("height", String(height))
  copy
    .querySelectorAll("[data-hit], [data-cursor]")
    .forEach((hit) => hit.remove())
  copy.style.removeProperty("--geometry-selection")
  if (pdf) {
    // Preserve the displayed caption widths when PDF uses different outline fonts.
    const captionLines = copy.querySelectorAll("text > tspan")
    element
      .querySelectorAll<SVGTSpanElement>("text > tspan")
      .forEach((line, index) => {
        const length = line.getComputedTextLength()
        if (!Number.isFinite(length) || length <= 0) return
        captionLines[index]?.setAttribute("textLength", String(length))
        captionLines[index]?.setAttribute("lengthAdjust", "spacingAndGlyphs")
      })
    // PDF outlines retain the label fill. SVG text paint-order differs in PDF renderers.
    for (const text of copy.querySelectorAll("text[paint-order]")) {
      text.removeAttribute("stroke")
      text.removeAttribute("stroke-width")
      text.removeAttribute("paint-order")
    }
  }
  return copy.outerHTML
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

export async function exportPage(
  element: SVGSVGElement,
  format: ImageFormat,
  language: string
) {
  const [, , width, height] = element
    .getAttribute("viewBox")!
    .split(" ")
    .map(Number) as [number, number, number, number]
  const source = cleanSvg(element, width, height, format === "pdf")
  if (format === "pdf") {
    const { createDiagramPdf } = await import("@workspace/svg-pdf")
    download(
      "geometry.pdf",
      await createDiagramPdf(source, "original", language, {
        keepPageSize: true,
      })
    )
    return
  }
  const svg = new Blob([source], { type: "image/svg+xml;charset=utf-8" })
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
  download(format === "jpeg" ? "geometry.jpg" : "geometry.png", image)
}
