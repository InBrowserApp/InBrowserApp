import { mathjax } from "mathjax-full/js/mathjax.js"
import { TeX } from "mathjax-full/js/input/tex.js"
import { SVG } from "mathjax-full/js/output/svg.js"
import { liteAdaptor } from "mathjax-full/js/adaptors/liteAdaptor.js"
import { RegisterHTMLHandler } from "mathjax-full/js/handlers/html.js"
import "mathjax-full/js/input/tex/ams/AmsConfiguration.js"
import "mathjax-full/js/input/tex/cancel/CancelConfiguration.js"
import "mathjax-full/js/input/tex/color/ColorConfiguration.js"

const adaptor = liteAdaptor()
RegisterHTMLHandler(adaptor)

function renderSvg(latex: string) {
  const typesetter = mathjax.document("", {
    InputJax: new TeX({ packages: ["base", "ams", "cancel", "color"] }),
    OutputJax: new SVG({ fontCache: "none" }),
  })
  const container = typesetter.convert(latex, { display: true })
  if (
    adaptor
      .tags(container, "g")
      .some((node) => adaptor.getAttribute(node, "data-mml-node") === "merror")
  ) {
    throw new Error("Invalid LaTeX")
  }

  const svg = adaptor.firstChild(container) as ReturnType<typeof adaptor.node>
  const [x, y, w, h] = adaptor
    .getAttribute(svg, "viewBox")
    .split(/\s+/)
    .map(Number)
  const unit = 28 / 1000
  const padding = 250
  const width = Math.ceil((w + padding * 2) * unit)
  const height = Math.ceil((h + padding * 2) * unit)
  adaptor.setAttribute(
    svg,
    "viewBox",
    `${x - padding} ${y - padding} ${w + padding * 2} ${h + padding * 2}`
  )
  adaptor.setAttribute(svg, "width", String(width))
  adaptor.setAttribute(svg, "height", String(height))
  adaptor.removeAttribute(svg, "style")
  const markup = adaptor
    .outerHTML(svg)
    .replaceAll('="currentColor"', '="#171a21"')
  return { markup, width, height }
}

async function png(svg: Blob, width: number, height: number) {
  const url = URL.createObjectURL(svg)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = document.createElement("canvas")
    const scale = Math.min(3, 8192 / Math.max(width, height))
    canvas.width = Math.ceil(width * scale)
    canvas.height = Math.ceil(height * scale)
    const context = canvas.getContext("2d")
    if (!context) throw new Error("Canvas is unavailable")
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob)
        else reject(new Error("PNG generation failed"))
      }, "image/png")
    })
  } finally {
    URL.revokeObjectURL(url)
  }
}

export async function exportEquation(
  latex: string,
  format: "png" | "svg" | "pdf"
) {
  const { markup, width, height } = renderSvg(latex)
  const svg = new Blob([markup], { type: "image/svg+xml" })
  if (format === "svg") return svg
  if (format === "png") return png(svg, width, height)

  const { createDiagramPdf } = await import("@workspace/svg-pdf")
  return createDiagramPdf(markup, "original", document.documentElement.lang)
}

export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = name
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
