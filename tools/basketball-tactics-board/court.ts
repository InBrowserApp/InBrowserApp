import { exampleBoard } from "@workspace/ui/lib/tactics-board"
import type { Point } from "@workspace/ui/lib/tactics-board"
import type { TacticsSurface } from "@workspace/ui/components/tool/tactics-editor"

const LENGTH = 28
const WIDTH = 15
const HALF_LENGTH = LENGTH / 2
const CENTRE = WIDTH / 2
const HOOP_DEPTH = 1.575
const THREE_POINT_RADIUS = 6.75
const THREE_POINT_INSET = 0.9
const FREE_THROW_DEPTH = 5.8
const KEY_HALF_WIDTH = 2.45
const CIRCLE_RADIUS = 1.8
const NO_CHARGE_RADIUS = 1.3
const BACKBOARD_DEPTH = 1.2
const BOARD_WIDTH = 105
const PADDING = 4
const BACKGROUND = "#d39560"
const LINE = "#624128"
const PATH_COLORS = { run: "#6b3422", pass: "#1d415d", outline: "#fff1d9" }

// The drawing uses metres from FIBA Official Basketball Rules, article 2.
function paintEnd(context: CanvasRenderingContext2D) {
  const laneX = CENTRE - KEY_HALF_WIDTH
  context.fillStyle = "#dcab76"
  context.fillRect(laneX, 0, 2 * KEY_HALF_WIDTH, FREE_THROW_DEPTH)
  context.strokeRect(laneX, 0, 2 * KEY_HALF_WIDTH, FREE_THROW_DEPTH)

  context.beginPath()
  context.arc(CENTRE, FREE_THROW_DEPTH, CIRCLE_RADIUS, 0, Math.PI)
  context.stroke()

  const angle = Math.acos((CENTRE - THREE_POINT_INSET) / THREE_POINT_RADIUS)
  const join = HOOP_DEPTH + THREE_POINT_RADIUS * Math.sin(angle)
  context.beginPath()
  context.moveTo(THREE_POINT_INSET, 0)
  context.lineTo(THREE_POINT_INSET, join)
  context.arc(
    CENTRE,
    HOOP_DEPTH,
    THREE_POINT_RADIUS,
    Math.PI - angle,
    angle,
    true
  )
  context.lineTo(WIDTH - THREE_POINT_INSET, 0)
  context.stroke()

  context.beginPath()
  context.moveTo(CENTRE - NO_CHARGE_RADIUS, BACKBOARD_DEPTH)
  context.lineTo(CENTRE - NO_CHARGE_RADIUS, HOOP_DEPTH)
  context.arc(CENTRE, HOOP_DEPTH, NO_CHARGE_RADIUS, Math.PI, 0, true)
  context.lineTo(CENTRE + NO_CHARGE_RADIUS, BACKBOARD_DEPTH)
  context.stroke()

  context.beginPath()
  context.moveTo(CENTRE - 0.9, BACKBOARD_DEPTH)
  context.lineTo(CENTRE + 0.9, BACKBOARD_DEPTH)
  context.stroke()
  context.beginPath()
  context.arc(CENTRE, HOOP_DEPTH, 0.225, 0, 2 * Math.PI)
  context.stroke()
}

function paintCourt(
  context: CanvasRenderingContext2D,
  { full, width, height }: { full: boolean; width: number; height: number }
) {
  const scale = BOARD_WIDTH / width
  const padding = PADDING / scale
  context.save()
  context.scale(scale, scale)
  context.fillStyle = BACKGROUND
  context.fillRect(
    -padding,
    -padding,
    width + padding * 2,
    height + padding * 2
  )
  for (let row = 0; row < 20; row++) {
    context.fillStyle = row % 2 ? "#edc38c" : "#f3cc98"
    context.fillRect(0, (row * height) / 20, width, height / 20)
  }
  context.strokeStyle = LINE
  context.lineWidth = 0.055

  if (full) {
    for (const [direction, baseline] of [
      [1, 0],
      [-1, width],
    ] as const) {
      context.save()
      context.transform(0, 1, direction, 0, baseline, 0)
      paintEnd(context)
      context.restore()
    }
    context.beginPath()
    context.moveTo(HALF_LENGTH, -0.15)
    context.lineTo(HALF_LENGTH, WIDTH + 0.15)
    context.stroke()
    context.beginPath()
    context.arc(HALF_LENGTH, CENTRE, CIRCLE_RADIUS, 0, 2 * Math.PI)
  } else {
    paintEnd(context)
    context.beginPath()
    context.arc(CENTRE, HALF_LENGTH, CIRCLE_RADIUS, Math.PI, 2 * Math.PI)
  }
  context.stroke()
  context.strokeRect(0, 0, width, height)
  context.restore()
}

function drawBall(
  context: CanvasRenderingContext2D,
  { x, y }: Point,
  radius: number
) {
  context.fillStyle = "#ed883c"
  context.strokeStyle = "#452c20"
  context.lineWidth = 0.23
  context.beginPath()
  context.arc(x, y, radius, 0, 2 * Math.PI)
  context.fill()
  context.stroke()
  context.beginPath()
  context.moveTo(x - radius, y)
  context.lineTo(x + radius, y)
  context.moveTo(x, y - radius)
  context.bezierCurveTo(
    x - radius * 0.9,
    y - radius * 0.4,
    x - radius * 0.9,
    y + radius * 0.4,
    x,
    y + radius
  )
  context.moveTo(x, y - radius)
  context.bezierCurveTo(
    x + radius * 0.9,
    y - radius * 0.4,
    x + radius * 0.9,
    y + radius * 0.4,
    x,
    y + radius
  )
  context.stroke()
}

function createCourt(full: boolean): TacticsSurface {
  const dimensions = {
    full,
    width: full ? LENGTH : WIDTH,
    height: full ? WIDTH : HALF_LENGTH,
  }
  return {
    width: BOARD_WIDTH,
    height: (BOARD_WIDTH * dimensions.height) / dimensions.width,
    padding: PADDING,
    background: BACKGROUND,
    pathColors: PATH_COLORS,
    focusColor: "#34224e",
    selectionColor: "#503668",
    drawField: (context) => paintCourt(context, dimensions),
    drawBall,
  }
}

export const HALF_COURT = createCourt(false)
export const FULL_COURT = createCourt(true)

export const HALF_EXAMPLE = exampleBoard(
  [
    [52, 78],
    [19, 57],
    [86, 57],
    [24, 18],
    [80, 17],
  ],
  [
    [52, 65],
    [29, 48],
    [75, 48],
    [36, 25],
    [67, 26],
  ],
  { x: 56, y: 75 },
  [
    { kind: "pass", from: { x: 54, y: 75 }, to: { x: 19, y: 57 } },
    { kind: "run", from: { x: 52, y: 75 }, to: { x: 45, y: 35 } },
    { kind: "pass", from: { x: 21, y: 55 }, to: { x: 41, y: 32 } },
  ]
)

export const FULL_EXAMPLE = exampleBoard(
  [
    [22, 28],
    [35, 13],
    [41, 43],
    [75, 11],
    [78, 40],
  ],
  [
    [54, 12],
    [55, 44],
    [65, 28],
    [91, 14],
    [93, 39],
  ],
  { x: 26, y: 27 },
  [
    { kind: "pass", from: { x: 26, y: 26 }, to: { x: 75, y: 11 } },
    { kind: "run", from: { x: 43, y: 43 }, to: { x: 68, y: 40 } },
  ]
)
