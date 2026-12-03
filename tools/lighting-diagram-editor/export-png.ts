import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { exportPng } from "@workspace/ui/lib/svg-to-png"

export async function downloadDiagram(
  board: SVGSVGElement,
  format: "png" | "svg" = "png"
) {
  const artwork = board.cloneNode(true) as SVGSVGElement
  for (const selection of artwork.querySelectorAll("[data-selection]")) {
    selection.remove()
  }
  const svg = new XMLSerializer().serializeToString(artwork)
  const blob = new Blob([svg], { type: "image/svg+xml" })
  if (format === "svg") {
    downloadBlob(blob, "lighting-diagram.svg")
    return
  }
  const url = URL.createObjectURL(blob)
  try {
    downloadBlob(await exportPng(url, 3), "lighting-diagram.png")
  } finally {
    URL.revokeObjectURL(url)
  }
}
