import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { exportPng } from "@workspace/ui/lib/svg-to-png"

export async function downloadDiagram(board: SVGSVGElement) {
  const artwork = board.cloneNode(true) as SVGSVGElement
  for (const selection of artwork.querySelectorAll("[data-selection]")) {
    selection.remove()
  }
  const svg = new XMLSerializer().serializeToString(artwork)
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
  try {
    downloadBlob(await exportPng(url, 3), "lighting-diagram.png")
  } finally {
    URL.revokeObjectURL(url)
  }
}
