import { downloadBlob } from "@workspace/ui/lib/download-blob"

export async function saveChart(
  svg: SVGSVGElement,
  filename: string,
  caption: string
) {
  const chart = svg.cloneNode(true) as SVGSVGElement
  chart.removeAttribute("class")
  chart.removeAttribute("style")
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
    const chartHeight = image.height * 2
    const captionHeight = 46
    canvas.height = chartHeight + captionHeight
    const context = canvas.getContext("2d")!
    context.fillStyle = "#fff"
    context.fillRect(0, chartHeight, canvas.width, captionHeight)
    context.drawImage(image, 0, 0, canvas.width, chartHeight)
    context.fillStyle = "#273649"
    context.font = "24px system-ui, sans-serif"
    context.direction = document.dir === "rtl" ? "rtl" : "ltr"
    context.textAlign = "center"
    context.textBaseline = "middle"
    context.fillText(
      caption,
      canvas.width / 2,
      chartHeight + captionHeight / 2,
      canvas.width - 36
    )
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/png")
    )
    if (!blob) throw new Error("Could not encode the chart")
    downloadBlob(blob, filename)
  } finally {
    URL.revokeObjectURL(url)
  }
}
