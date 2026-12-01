import type { Touch } from "./core/touches"

const colors = [
  "#1d4ed8",
  "#15803d",
  "#a21caf",
  "#b45309",
  "#0e7490",
  "#b91c1c",
]

export function paintMarkers(
  element: HTMLCanvasElement,
  touches: Iterable<Touch>
) {
  const context = element.getContext("2d")
  if (!context) return
  const ratio = window.devicePixelRatio
  const { clientWidth: width, clientHeight: height } = element
  const pixelWidth = Math.round(width * ratio)
  const pixelHeight = Math.round(height * ratio)
  if (element.width !== pixelWidth) element.width = pixelWidth
  if (element.height !== pixelHeight) element.height = pixelHeight
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  context.clearRect(0, 0, width, height)
  context.font = "600 14px system-ui"
  context.textAlign = "center"
  context.textBaseline = "middle"
  context.strokeStyle = "#fff"
  context.lineWidth = 2

  for (const touch of touches) {
    const x = touch.x * width
    const y = touch.y * height
    context.beginPath()
    context.arc(x, y, 17, 0, 2 * Math.PI)
    context.fillStyle = colors[(touch.label - 1) % colors.length]!
    context.fill()
    context.stroke()
    context.fillStyle = "#fff"
    context.fillText(String(touch.label), x, y)
  }
}
