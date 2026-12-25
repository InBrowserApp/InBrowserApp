import { exportPng } from "@workspace/ui/lib/svg-to-png"
export async function exportChart(svg: SVGSVGElement, scale: number) {
  const copy = svg.cloneNode(true) as SVGSVGElement
  copy.removeAttribute("class")
  const source = new Blob([new XMLSerializer().serializeToString(copy)], {
    type: "image/svg+xml;charset=utf-8",
  })
  if (!scale) return source
  const url = URL.createObjectURL(source)
  try {
    return await exportPng(url, scale)
  } finally {
    URL.revokeObjectURL(url)
  }
}
