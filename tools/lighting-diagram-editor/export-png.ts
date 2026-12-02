import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { HEIGHT, WIDTH } from "./diagram"

export async function downloadDiagram(board: SVGSVGElement) {
  const artwork = board.cloneNode(true) as SVGSVGElement
  for (const selection of artwork.querySelectorAll("[data-selection]")) {
    selection.remove()
  }
  artwork.setAttribute("width", String(WIDTH))
  artwork.setAttribute("height", String(HEIGHT))

  const svg = new XMLSerializer().serializeToString(artwork)
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
  try {
    const image = new Image()
    image.src = url
    await image.decode()

    const canvas = document.createElement("canvas")
    canvas.width = WIDTH * 3
    canvas.height = HEIGHT * 3
    const context = canvas.getContext("2d")
    if (!context) throw new Error("Could not create an export canvas")
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, "image/png")
    })
    if (!blob) throw new Error("Could not encode PNG")
    downloadBlob(blob, "lighting-diagram.png")
  } finally {
    URL.revokeObjectURL(url)
  }
}
