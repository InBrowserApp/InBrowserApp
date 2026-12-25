import { exportPng } from "@workspace/ui/lib/svg-to-png"

export function chartSvg(svg: SVGSVGElement) {
  const copy = svg.cloneNode(true) as SVGSVGElement
  copy.removeAttribute("class")
  const xml = new XMLSerializer().serializeToString(copy)
  const safe = xml.replace(
    // oxlint-disable-next-line no-control-regex -- XML 1.0 excludes these characters.
    /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/gu,
    " "
  )
  return new Blob([safe], {
    type: "image/svg+xml;charset=utf-8",
  })
}

export async function chartPng(svg: Blob, scale = 3) {
  const url = URL.createObjectURL(svg)
  try {
    return await exportPng(url, scale)
  } finally {
    URL.revokeObjectURL(url)
  }
}
