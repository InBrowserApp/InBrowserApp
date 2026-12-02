import { COURT_ROWS } from "./core/rotation"
import type { Rotation } from "./core/rotation"
import type { Messages } from "./messages"

const WIDTH = 580
const HEIGHT = 510
const GUTTER = 20
const INK = "#18344a"
const SURFACE = "#f4cf9b"
const SERVE = "#ffe09a"

function fittedName(
  context: CanvasRenderingContext2D,
  name: string,
  width: number
) {
  if (context.measureText(name).width <= width) return name
  const symbols = Array.from(name)
  let low = 0
  let high = symbols.length
  while (low < high) {
    const mid = Math.ceil((low + high) / 2)
    if (
      context.measureText(`${symbols.slice(0, mid).join("")}…`).width <= width
    )
      low = mid
    else high = mid - 1
  }
  return `${symbols.slice(0, low).join("")}…`
}

function drawRotation(
  context: CanvasRenderingContext2D,
  rotation: Rotation,
  m: Messages,
  x: number,
  y: number
) {
  const left = x + 18
  const top = y + 54
  const width = WIDTH - 36
  const height = HEIGHT - 72
  const net = 32
  const rowHeight = (height - net) / 2
  context.fillStyle = "#ffffff"
  context.fillRect(x, y, WIDTH, HEIGHT)
  context.fillStyle = INK
  context.font = "700 26px system-ui, sans-serif"
  context.fillText(
    m.rotation.replace("{rotation}", String(rotation.number)),
    x + WIDTH / 2,
    y + 28,
    WIDTH - 28
  )

  context.fillStyle = SURFACE
  context.fillRect(left, top, width, height)
  context.fillStyle = INK
  context.fillRect(left, top, width, net)
  context.fillStyle = "#ffffff"
  context.font = "600 17px system-ui, sans-serif"
  context.fillText(m.net, x + WIDTH / 2, top + net / 2, width - 20)
  context.strokeStyle = INK
  context.lineWidth = 2
  context.strokeRect(left, top, width, height)
  context.beginPath()
  context.moveTo(left, top + net + rowHeight)
  context.lineTo(left + width, top + net + rowHeight)
  context.stroke()

  for (const [rowIndex, { row, positions }] of COURT_ROWS.entries()) {
    const rowY = top + net + rowHeight * rowIndex
    context.fillStyle = INK
    context.font = "600 18px system-ui, sans-serif"
    context.fillText(m[row], x + WIDTH / 2, rowY + 31, width - 20)
    const tileWidth = (width - 48) / 3
    for (const [column, position] of positions.entries()) {
      const tileX = left + 12 + (tileWidth + 12) * column
      const tileY = rowY + 56
      context.fillStyle = position === 1 ? SERVE : "#fffaf0"
      context.fillRect(tileX, tileY, tileWidth, 114)
      context.strokeStyle = INK
      context.lineWidth = position === 1 ? 3 : 1
      context.strokeRect(tileX, tileY, tileWidth, 114)
      context.fillStyle = INK
      context.font = "600 15px system-ui, sans-serif"
      context.fillText(
        m.position.replace("{position}", String(position)),
        tileX + tileWidth / 2,
        tileY + 24,
        tileWidth - 14
      )
      context.font = "700 22px system-ui, sans-serif"
      context.fillText(
        fittedName(context, rotation.players[position - 1]!, tileWidth - 16),
        tileX + tileWidth / 2,
        tileY + 56
      )
      if (position === 1) {
        context.font = "600 15px system-ui, sans-serif"
        context.fillText(
          m.server,
          tileX + tileWidth / 2,
          tileY + 88,
          tileWidth - 14
        )
      }
    }
  }
}

export function paintRotations(
  canvas: HTMLCanvasElement,
  rotations: Rotation[],
  messages: Messages,
  direction: "ltr" | "rtl"
) {
  const columns = rotations.length === 1 ? 1 : 2
  const rows = Math.ceil(rotations.length / columns)
  canvas.width = columns * WIDTH + (columns + 1) * GUTTER
  canvas.height = rows * HEIGHT + (rows + 1) * GUTTER
  const context = canvas.getContext("2d")
  if (!context) return false
  context.fillStyle = "#e9eff2"
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.textAlign = "center"
  context.textBaseline = "middle"
  context.direction = direction
  rotations.forEach((rotation, index) => {
    const x = GUTTER + (index % columns) * (WIDTH + GUTTER)
    const y = GUTTER + Math.floor(index / columns) * (HEIGHT + GUTTER)
    drawRotation(context, rotation, messages, x, y)
  })
  return true
}
