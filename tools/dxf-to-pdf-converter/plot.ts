import { pageLayout, prepareArtwork } from "@workspace/svg-pdf/svg"
import type { PageSize } from "@workspace/svg-pdf/svg"
import type { exportSvg } from "@workspace/dxf-drawing/vector"

export type PlotDrawing = NonNullable<ReturnType<typeof exportSvg>>
export type PaperSize = Exclude<PageSize, "original">

export function plotLayout(drawing: PlotDrawing, size: PaperSize) {
  return pageLayout(
    { width: drawing.viewBoxWidth, height: drawing.viewBoxHeight },
    size
  )
}

export async function plotPdf(drawing: PlotDrawing, size: PaperSize) {
  const artwork = prepareArtwork(await drawing.svg.text())
  const { artworkWidth } = plotLayout(drawing, size)
  // Use a 0.25 mm plot stroke regardless of the drawing's coordinate units.
  const stroke = (drawing.viewBoxWidth / artworkWidth) * ((0.25 * 96) / 25.4)
  for (const path of artwork.root.querySelectorAll("path[stroke]")) {
    path.removeAttribute("vector-effect")
    const weight = path.hasAttribute("stroke-linecap") ? 2 : 1
    path.setAttribute("stroke-width", String(stroke * weight))
  }

  const { createPdf } = await import("@workspace/svg-pdf/export")
  return (await createPdf(artwork, size)).output("blob")
}
