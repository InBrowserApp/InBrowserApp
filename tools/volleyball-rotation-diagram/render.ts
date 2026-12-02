import { COURT_ROWS } from "./core/rotation"
import type { Rotation } from "./core/rotation"
import type { Messages } from "./messages"

const WIDTH = 580
const HEIGHT = 510
const GUTTER = 20
const INK = "#18344a"
const SURFACE = "#f4cf9b"
const SERVE = "#ffe09a"
const nameSegmenter =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null

function isolateName(name: string) {
  // First-strong isolation gives player names the same direction as the HTML tiles.
  return `\u2068${name}\u2069`
}

function fittedName(
  context: CanvasRenderingContext2D,
  name: string,
  width: number
) {
  const fullName = isolateName(name)
  if (context.measureText(fullName).width <= width) return fullName

  let prefix = ""
  for (const part of nameSegmenter?.segment(name) ?? name) {
    const next = prefix + (typeof part === "string" ? part : part.segment)
    if (context.measureText(isolateName(`${next}…`)).width > width) break
    prefix = next
  }
  return isolateName(`${prefix}…`)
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
  const tileWidth = (width - 48) / 3
  const centerX = x + WIDTH / 2
  context.fillStyle = "#ffffff"
  context.fillRect(x, y, WIDTH, HEIGHT)
  context.fillStyle = INK
  context.font = "700 26px system-ui, sans-serif"
  context.fillText(
    m.rotation.replace("{rotation}", String(rotation.number)),
    centerX,
    y + 28,
    WIDTH - 28
  )

  context.fillStyle = SURFACE
  context.fillRect(left, top, width, height)
  context.fillStyle = INK
  context.fillRect(left, top, width, net)
  context.fillStyle = "#ffffff"
  context.font = "600 17px system-ui, sans-serif"
  context.fillText(m.net, centerX, top + net / 2, width - 20)
  context.strokeStyle = INK
  context.lineWidth = 2
  context.strokeRect(left, top, width, height)
  context.beginPath()
  context.moveTo(left, top + net + rowHeight)
  context.lineTo(left + width, top + net + rowHeight)
  context.stroke()

  for (const [rowIndex, { row, positions }] of COURT_ROWS.entries()) {
    const rowY = top + net + rowHeight * rowIndex
    const tileY = rowY + 56
    context.fillStyle = INK
    context.font = "600 18px system-ui, sans-serif"
    context.fillText(m[row], centerX, rowY + 31, width - 20)
    for (const [column, position] of positions.entries()) {
      const tileX = left + 12 + (tileWidth + 12) * column
      const tileCenter = tileX + tileWidth / 2
      const isServer = position === 1
      context.fillStyle = isServer ? SERVE : "#fffaf0"
      context.fillRect(tileX, tileY, tileWidth, 114)
      context.strokeStyle = INK
      context.lineWidth = isServer ? 3 : 1
      context.strokeRect(tileX, tileY, tileWidth, 114)
      context.fillStyle = INK
      context.font = "600 15px system-ui, sans-serif"
      context.fillText(
        m.position.replace("{position}", String(position)),
        tileCenter,
        tileY + 24,
        tileWidth - 14
      )
      context.font = "700 22px system-ui, sans-serif"
      context.fillText(
        fittedName(context, rotation.players[position - 1]!, tileWidth - 16),
        tileCenter,
        tileY + 56
      )
      if (isServer) {
        context.font = "600 15px system-ui, sans-serif"
        context.fillText(m.server, tileCenter, tileY + 88, tileWidth - 14)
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
