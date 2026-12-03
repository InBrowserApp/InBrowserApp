import { downloadBlob } from "@workspace/ui/lib/download-blob"

export function saveSvg(svg: SVGSVGElement | null) {
  if (!svg) return
  const exportSvg = svg.cloneNode(true) as SVGSVGElement
  exportSvg.removeAttribute("style")
  exportSvg.removeAttribute("class")
  for (const element of exportSvg.querySelectorAll(
    "[class], [tabindex], [role]"
  )) {
    element.removeAttribute("class")
    element.removeAttribute("tabindex")
    element.removeAttribute("role")
    element.removeAttribute("aria-keyshortcuts")
  }
  const xml = new XMLSerializer().serializeToString(exportSvg)
  downloadBlob(new Blob([xml], { type: "image/svg+xml" }), "er-diagram.svg")
}
