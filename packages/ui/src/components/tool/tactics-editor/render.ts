import { MIN_ARROW_LENGTH, boardSize } from "@workspace/ui/lib/tactics-board"
import type {
  Arrow,
  ArrowKind,
  Board,
  BoardDimensions,
  Marker,
  Point,
  Team,
} from "@workspace/ui/lib/tactics-board"

export type TacticsSurface = BoardDimensions & {
  background: string
  pathColors: Record<ArrowKind, string> & { outline: string }
  focusColor: string
  selectionColor: string
  drawField: (context: CanvasRenderingContext2D) => void
  drawBall: (
    context: CanvasRenderingContext2D,
    point: Point,
    radius: number
  ) => void
}

export const EXPORT_SCALE = 12
export const TEAM_COLORS: Record<Team, string> = {
  home: "#204ab4",
  away: "#b92342",
}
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
  radius: number,
  colors: TacticsSurface["pathColors"]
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
  context.strokeStyle = colors.outline
  context.stroke()
  context.lineWidth = selected ? 1 : 0.72
  context.strokeStyle = colors[kind]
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
  context.strokeStyle = colors.outline
  context.lineWidth = 0.26
  context.stroke()
  context.fillStyle = colors[kind]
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
  selected: boolean,
  surface: TacticsSurface
) {
  const { x, y } = marker.point
  if (selected) {
    markerOutline(context, marker, radius + 0.55)
    context.strokeStyle = surface.selectionColor
    context.lineWidth = 0.34
    context.stroke()
  }
  if (marker.kind === "ball") {
    surface.drawBall(context, marker.point, radius * BALL_RADIUS_RATIO)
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
  surface: TacticsSurface,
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
  const scale = context.canvas.width / boardSize(surface).width
  const offset = scale * surface.padding
  context.setTransform(scale, 0, 0, scale, offset, offset)
  surface.drawField(context)
  for (const arrow of board.arrows)
    drawArrow(
      context,
      arrow,
      selected === arrow.id,
      board.markers,
      radius,
      surface.pathColors
    )
  if (preview)
    drawArrow(context, preview, true, board.markers, radius, surface.pathColors)
  for (const marker of board.markers)
    drawMarker(context, marker, radius, selected === marker.id, surface)
  if (anchor) {
    circle(context, anchor.x, anchor.y, 1)
    context.fillStyle = surface.pathColors.run
    context.fill()
  }
}
