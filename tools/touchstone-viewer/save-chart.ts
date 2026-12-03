import { downloadBlob } from "@workspace/ui/lib/download-blob"

export async function saveChart(svg: SVGSVGElement, filename: string) {
  const chart = svg.cloneNode(true) as SVGSVGElement
  chart.removeAttribute("class")
  chart.style.setProperty("--plot-bg", "#fff")
  chart.style.setProperty("--plot-grid", "#d9e1e9")
  chart.style.setProperty("--plot-ink", "#273649")
  const xml = new XMLSerializer().serializeToString(chart)
  const url = URL.createObjectURL(
    new Blob([xml], { type: "image/svg+xml;charset=utf-8" })
  )
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = document.createElement("canvas")
    canvas.width = image.width * 2
    canvas.height = image.height * 2
    canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/png")
    )
    if (!blob) throw new Error("Could not encode the chart")
    downloadBlob(blob, filename)
  } finally {
    URL.revokeObjectURL(url)
  }
}
