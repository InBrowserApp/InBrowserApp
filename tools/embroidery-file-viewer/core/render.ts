import type { Embroidery } from "./embroidery"
import type englishMessages from "../messages/en.json"

const illustrative = [
  "#235d86",
  "#a32e54",
  "#347154",
  "#9d5a13",
  "#6746a1",
  "#3f5268",
]
const fabricColor = "#d7d2c8"

export function swatch(color: string | undefined, index: number) {
  return color ?? illustrative[index % illustrative.length]!
}

export function drawStitches(
  context: CanvasRenderingContext2D,
  design: Embroidery,
  width: number,
  height: number,
  selected: number | null = null
) {
  const { left, top, width: designWidth, height: designHeight } = design.bounds
  const padding = Math.min(width, height) * 0.09
  const scale = Math.min(
    (width - 2 * padding) / Math.max(designWidth, 1),
    (height - 2 * padding) / Math.max(designHeight, 1)
  )

  context.fillStyle = fabricColor
  context.fillRect(0, 0, width, height)
  context.save()
  context.translate(
    (width - designWidth * scale) / 2,
    (height - designHeight * scale) / 2
  )
  context.scale(scale, scale)
  context.translate(-left, -top)
  context.lineWidth = Math.max(1.6 / scale, Math.min(1.3, 4 / scale))
  context.lineCap = "round"
  context.lineJoin = "round"

  design.threads.forEach(({ color, paths }, index) => {
    if (selected !== null && index !== selected) return
    context.strokeStyle = swatch(color, index)
    for (const path of paths) {
      const [x, y] = path[0]!
      context.beginPath()
      context.moveTo(x, y)
      for (let pointIndex = 1; pointIndex < path.length; pointIndex++) {
        const [pointX, pointY] = path[pointIndex]!
        context.lineTo(pointX, pointY)
      }
      if (path.length === 1) context.lineTo(x, y)
      context.stroke()
    }
  })
  context.restore()
}

type Confirmation = {
  design: Embroidery
  name: string
  size: string
  count: string
  note: string
  formatIndex: (index: number) => string
  messages: typeof englishMessages
}

export function confirmationPng({
  design,
  name,
  size,
  count,
  note,
  formatIndex,
  messages,
}: Confirmation) {
  const width = 1200
  const inset = 48
  const chartColumns = 4
  const chartRowHeight = 55
  const chartTop = 830
  const rowCount = Math.ceil(design.threads.length / chartColumns)
  const height = chartTop + rowCount * chartRowHeight + (note ? 75 : 40)
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Could not create canvas")

  const rtl = document.documentElement.dir === "rtl"
  const textEdge = rtl ? width - inset : inset
  const contentWidth = width - 2 * inset
  context.fillStyle = "#fff"
  context.fillRect(0, 0, width, height)
  context.direction = rtl ? "rtl" : "ltr"
  context.textAlign = "start"
  context.fillStyle = "#1c2028"
  context.font = "bold 36px system-ui, sans-serif"
  context.fillText(messages.confirmation, textEdge, 64, contentWidth)
  context.font = "27px system-ui, sans-serif"
  context.fillText(name, textEdge, 110, contentWidth)
  context.font = "22px system-ui, sans-serif"
  context.fillText(
    `${messages.dimensions}  ${size}     ·     ${messages.stitches}  ${count}`,
    textEdge,
    150,
    contentWidth
  )

  context.save()
  context.translate(inset, 180)
  drawStitches(context, design, contentWidth, 580)
  context.restore()

  context.fillStyle = "#1c2028"
  context.font = "bold 27px system-ui, sans-serif"
  context.fillText(messages.threadOrder, textEdge, chartTop - 24, contentWidth)
  design.threads.forEach(({ color }, index) => {
    const columnWidth = contentWidth / chartColumns
    const column = rtl
      ? chartColumns - 1 - (index % chartColumns)
      : index % chartColumns
    const x = inset + column * columnWidth
    const y = chartTop + Math.floor(index / chartColumns) * chartRowHeight
    const swatchX = rtl ? x + columnWidth - 30 : x
    context.fillStyle = swatch(color, index)
    context.fillRect(swatchX, y, 30, 30)
    context.strokeStyle = "#777"
    context.strokeRect(swatchX, y, 30, 30)
    context.fillStyle = "#1c2028"
    context.font = "20px system-ui, sans-serif"
    const labelX = rtl ? swatchX - 12 : swatchX + 42
    const label = messages.threadStep.replace(
      "{number}",
      formatIndex(index + 1)
    )
    context.fillText(
      `${label}  ${color?.toUpperCase() ?? "—"}`,
      labelX,
      y + 23,
      columnWidth - 55
    )
  })

  if (note) {
    context.fillStyle = "#565e69"
    context.font = "20px system-ui, sans-serif"
    context.fillText(note, textEdge, height - 40, contentWidth)
  }

  return new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png")
  )
}
