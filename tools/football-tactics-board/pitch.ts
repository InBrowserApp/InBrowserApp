import { boardSize, exampleBoard } from "@workspace/ui/lib/tactics-board"
import type { Point } from "@workspace/ui/lib/tactics-board"
import type { TacticsSurface } from "@workspace/ui/components/tool/tactics-editor"

const PITCH_WIDTH = 105
const PITCH_HEIGHT = 68
const PADDING = 4
const FIELD_LINE = "#eef7eb"

export const footballPitch: TacticsSurface = {
  width: PITCH_WIDTH,
  height: PITCH_HEIGHT,
  padding: PADDING,
  background: "#104a35",
  pathColors: { run: "#ffd27a", pass: "#fffdf3", outline: "#16392e" },
  focusColor: "#fff",
  selectionColor: "#ffe6a3",
  drawField: drawPitch,
  drawBall,
}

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
  context.fillStyle = footballPitch.background
  const { width, height } = boardSize(footballPitch)
  context.fillRect(-PADDING, -PADDING, width, height)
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

function drawBall(
  context: CanvasRenderingContext2D,
  { x, y }: Point,
  radius: number
) {
  circle(context, x, y, radius)
  context.fillStyle = "#fffdf3"
  context.strokeStyle = "#152c22"
  context.lineWidth = 0.23
  context.fill()
  context.stroke()
  context.beginPath()
  for (let index = 0; index < 5; index++) {
    const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2
    context.lineTo(
      x + 0.48 * radius * Math.cos(angle),
      y + 0.48 * radius * Math.sin(angle)
    )
  }
  context.closePath()
  context.fillStyle = "#152c22"
  context.fill()
}

const home = [
  [8, 34],
  [23, 9],
  [23, 25],
  [23, 43],
  [23, 59],
  [38, 17],
  [39, 34],
  [38, 51],
  [52, 9],
  [52, 34],
  [52, 59],
] as const
const away = [
  [97, 34],
  [83, 9],
  [83, 25],
  [83, 43],
  [83, 59],
  [70, 9],
  [70, 25],
  [70, 43],
  [70, 59],
  [60, 23],
  [60, 45],
] as const

export const footballExample = exampleBoard(home, away, { x: 45, y: 34 }, [
  { kind: "pass", from: { x: 45, y: 36 }, to: { x: 51, y: 55 } },
  { kind: "run", from: { x: 55, y: 59 }, to: { x: 66, y: 54 } },
])
