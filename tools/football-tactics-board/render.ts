import {
  BOARD_HEIGHT,
  BOARD_WIDTH,
  MIN_ARROW_LENGTH,
  PADDING,
  PITCH_HEIGHT,
  PITCH_WIDTH,
} from "./core/board"
import type { Arrow, ArrowKind, Board, Marker, Point, Team } from "./core/board"

export const EXPORT_SCALE = 12
export const TEAM_COLORS: Record<Team, string> = {
  home: "#204ab4",
  away: "#b92342",
}
const ARROW_COLORS: Record<ArrowKind, string> = {
  run: "#ffd27a",
  pass: "#fffdf3",
}
const FIELD_LINE = "#eef7eb"
const BALL_RADIUS_RATIO = 0.65

function circle(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number
) {
  context.beginPath()
  context.arc(x, y, radius, 0, 2 * Math.PI)
}

function drawPitch(context: CanvasRenderingContext2D) {
  const midX = PITCH_WIDTH / 2
  const midY = PITCH_HEIGHT / 2
  const goalHalf = 7.32 / 2
  const penaltyHalf = goalHalf + 16.5
  const goalAreaHalf = goalHalf + 5.5
  const angle = Math.acos((16.5 - 11) / 9.15)
  context.fillStyle = "#104a35"
  context.fillRect(-PADDING, -PADDING, BOARD_WIDTH, BOARD_HEIGHT)
  const stripeWidth = PITCH_WIDTH / 10
  for (let index = 0; index < 10; index++) {
    context.fillStyle = index % 2 === 0 ? "#206d50" : "#1a6248"
    context.fillRect(index * stripeWidth, 0, stripeWidth, PITCH_HEIGHT)
  }

  context.strokeStyle = FIELD_LINE
  context.fillStyle = FIELD_LINE
  context.lineWidth = 0.23
  context.strokeRect(0, 0, PITCH_WIDTH, PITCH_HEIGHT)
  context.strokeRect(-2.6, midY - goalHalf, 2.6, 2 * goalHalf)
  context.strokeRect(PITCH_WIDTH, midY - goalHalf, 2.6, 2 * goalHalf)
  context.strokeRect(0, midY - penaltyHalf, 16.5, 2 * penaltyHalf)
  context.strokeRect(
    PITCH_WIDTH - 16.5,
    midY - penaltyHalf,
    16.5,
    2 * penaltyHalf
  )
  context.strokeRect(0, midY - goalAreaHalf, 5.5, 2 * goalAreaHalf)
  context.strokeRect(
    PITCH_WIDTH - 5.5,
    midY - goalAreaHalf,
    5.5,
    2 * goalAreaHalf
  )
  context.beginPath()
  context.moveTo(midX, 0)
  context.lineTo(midX, PITCH_HEIGHT)
  context.stroke()
  circle(context, midX, midY, 9.15)
  context.stroke()
  for (const x of [11, midX, PITCH_WIDTH - 11]) {
    circle(context, x, midY, 0.36)
    context.fill()
  }
  for (const [x, y, radius, start, end] of [
    [11, midY, 9.15, -angle, angle],
    [PITCH_WIDTH - 11, midY, 9.15, Math.PI - angle, Math.PI + angle],
    [0, 0, 1, 0, Math.PI / 2],
    [PITCH_WIDTH, 0, 1, Math.PI / 2, Math.PI],
    [0, PITCH_HEIGHT, 1, -Math.PI / 2, 0],
    [PITCH_WIDTH, PITCH_HEIGHT, 1, Math.PI, (3 * Math.PI) / 2],
  ] as const) {
    context.beginPath()
    context.arc(x, y, radius, start, end)
    context.stroke()
  }
}

export type Path = Pick<Arrow, "kind" | "from" | "to">

export function visibleArrowEnd(
  path: Path,
  markers: readonly Marker[],
  radius: number
): Point {
  const { from, to } = path
  const length = Math.hypot(to.x - from.x, to.y - from.y)
  if (length <= MIN_ARROW_LENGTH) return to
  const dx = (to.x - from.x) / length
  const dy = (to.y - from.y) / length
  let retreat = 0

  for (const marker of markers) {
    const x = to.x - marker.point.x
    const y = to.y - marker.point.y
    let edge: number
    if (marker.kind === "away") {
      if (Math.max(Math.abs(x), Math.abs(y)) >= radius) continue
      const horizontal = dx ? (x + Math.sign(dx) * radius) / dx : Infinity
      const vertical = dy ? (y + Math.sign(dy) * radius) / dy : Infinity
      edge = Math.min(horizontal, vertical)
    } else {
      const size = marker.kind === "ball" ? radius * BALL_RADIUS_RATIO : radius
      if (Math.hypot(x, y) >= size) continue
      const perpendicular = x * dy - y * dx
      edge =
        x * dx + y * dy + Math.sqrt(size * size - perpendicular * perpendicular)
    }
    retreat = Math.max(retreat, edge + 0.35)
  }

  const amount = Math.min(retreat, length - MIN_ARROW_LENGTH)
  return { x: to.x - amount * dx, y: to.y - amount * dy }
}

function drawArrow(
  context: CanvasRenderingContext2D,
  path: Path,
  selected: boolean,
  markers: Marker[],
  radius: number
) {
  const { from, kind } = path
  const to = visibleArrowEnd(path, markers, radius)
  const distance = Math.hypot(to.x - from.x, to.y - from.y)
  if (distance < MIN_ARROW_LENGTH) return
  const angle = Math.atan2(to.y - from.y, to.x - from.x)
  const head = Math.min(2.8, distance * 0.42)
  const shaft: Point = {
    x: to.x - head * 0.73 * Math.cos(angle),
    y: to.y - head * 0.73 * Math.sin(angle),
  }
  context.save()
  context.lineCap = "round"
  context.setLineDash(kind === "pass" ? [1.5, 1.15] : [])
  context.beginPath()
  context.moveTo(from.x, from.y)
  context.lineTo(shaft.x, shaft.y)
  context.lineWidth = selected ? 1.45 : 1.12
  context.strokeStyle = "#16392e"
  context.stroke()
  context.lineWidth = selected ? 1 : 0.72
  context.strokeStyle = ARROW_COLORS[kind]
  context.stroke()
  context.setLineDash([])
  context.beginPath()
  context.moveTo(to.x, to.y)
  for (const offset of [-0.46, 0.46]) {
    context.lineTo(
      to.x - head * Math.cos(angle + offset),
      to.y - head * Math.sin(angle + offset)
    )
  }
  context.closePath()
  context.strokeStyle = "#16392e"
  context.lineWidth = 0.26
  context.stroke()
  context.fillStyle = ARROW_COLORS[kind]
  context.fill()
  context.restore()
}

function markerOutline(
  context: CanvasRenderingContext2D,
  marker: Marker,
  radius: number
) {
  const { x, y } = marker.point
  if (marker.kind === "away") {
    context.beginPath()
    context.roundRect(
      x - radius,
      y - radius,
      2 * radius,
      2 * radius,
      radius * 0.32
    )
  } else {
    circle(context, x, y, radius)
  }
}

function drawMarker(
  context: CanvasRenderingContext2D,
  marker: Marker,
  radius: number,
  selected: boolean
) {
  const { x, y } = marker.point
  if (selected) {
    markerOutline(context, marker, radius + 0.55)
    context.strokeStyle = "#ffe6a3"
    context.lineWidth = 0.34
    context.stroke()
  }
  if (marker.kind === "ball") {
    const ballRadius = radius * BALL_RADIUS_RATIO
    circle(context, x, y, ballRadius)
    context.fillStyle = "#fffdf3"
    context.strokeStyle = "#152c22"
    context.lineWidth = 0.23
    context.fill()
    context.stroke()
    context.beginPath()
    for (let index = 0; index < 5; index++) {
      const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2
      context.lineTo(
        x + 0.48 * ballRadius * Math.cos(angle),
        y + 0.48 * ballRadius * Math.sin(angle)
      )
    }
    context.closePath()
    context.fillStyle = "#152c22"
    context.fill()
    return
  }
  markerOutline(context, marker, radius)
  context.fillStyle = TEAM_COLORS[marker.kind]
  context.strokeStyle = "#fffdf3"
  context.lineWidth = 0.34
  context.fill()
  context.stroke()
  context.fillStyle = "#fffdf3"
  context.textAlign = "center"
  context.textBaseline = "middle"
  context.font = `700 ${radius * 1.15}px system-ui, sans-serif`
  context.fillText(String(marker.number), x, y, radius * 1.64)
}

export function drawBoard(
  context: CanvasRenderingContext2D,
  board: Board,
  {
    radius = 2.4,
    selected = null,
    preview = null,
    anchor = null,
  }: {
    radius?: number
    selected?: number | null
    preview?: Path | null
    anchor?: Point | null
  } = {}
) {
  const scale = context.canvas.width / BOARD_WIDTH
  context.setTransform(scale, 0, 0, scale, PADDING * scale, PADDING * scale)
  drawPitch(context)
  for (const arrow of board.arrows)
    drawArrow(context, arrow, selected === arrow.id, board.markers, radius)
  if (preview) drawArrow(context, preview, true, board.markers, radius)
  for (const marker of board.markers)
    drawMarker(context, marker, radius, selected === marker.id)
  if (anchor) {
    circle(context, anchor.x, anchor.y, 1)
    context.fillStyle = ARROW_COLORS.run
    context.fill()
  }
}
