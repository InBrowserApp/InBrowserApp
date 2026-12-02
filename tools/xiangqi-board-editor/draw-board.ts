import { GLYPHS } from "./core/position"
import type { Position } from "./core/position"

export const WIDTH = 920
export const HEIGHT = 1050
export const FILES = "abcdefghi"
export const PIECE_FONT = "58px XiangqiBoard, serif"

const START = 60
const STEP = 100
const INK = "#76522f"

function point(column: number, row: number) {
  return [START + STEP * column, START + STEP * row] as const
}

export function drawBoard(
  ctx: CanvasRenderingContext2D,
  position: Position,
  flipped: boolean
) {
  function line(x1: number, y1: number, x2: number, y2: number) {
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
  }

  ctx.fillStyle = "#f5e5c9"
  ctx.fillRect(0, 0, WIDTH, HEIGHT)
  ctx.strokeStyle = "#b58d5f"
  ctx.lineWidth = 2
  ctx.strokeRect(10, 10, WIDTH - 20, HEIGHT - 20)
  ctx.strokeStyle = INK
  ctx.beginPath()
  for (let row = 0; row < 10; row++) line(...point(0, row), ...point(8, row))
  for (let column = 0; column < 9; column++) {
    if (column === 0 || column === 8)
      line(...point(column, 0), ...point(column, 9))
    else {
      line(...point(column, 0), ...point(column, 4))
      line(...point(column, 5), ...point(column, 9))
    }
  }
  for (const row of [0, 7]) {
    line(...point(3, row), ...point(5, row + 2))
    line(...point(5, row), ...point(3, row + 2))
  }
  ctx.stroke()

  function marks(column: number, row: number) {
    const [x, y] = point(column, row)
    for (const direction of [-1, 1]) {
      if (column + direction < 0 || column + direction > 8) continue
      for (const vertical of [-1, 1]) {
        const inner = x + direction * 9
        const outer = x + direction * 22
        const top = y + vertical * 9
        ctx.moveTo(outer, top)
        ctx.lineTo(inner, top)
        ctx.lineTo(inner, y + vertical * 22)
      }
    }
  }

  ctx.beginPath()
  ctx.lineWidth = 1.5
  for (const row of [2, 7]) {
    marks(1, row)
    marks(7, row)
  }
  for (const row of [3, 6]) {
    for (const column of [0, 2, 4, 6, 8]) marks(column, row)
  }
  ctx.stroke()

  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillStyle = INK
  ctx.font = "41px XiangqiBoard, serif"
  const river = START + STEP * 4.5
  ctx.fillText("楚 河", WIDTH / 4 + 15, river + 4)
  ctx.fillText("漢 界", WIDTH * 0.75 - 15, river + 4)

  ctx.fillStyle = "#694c32"
  ctx.font = "22px ui-monospace, monospace"
  for (let column = 0; column < 9; column++) {
    ctx.fillText(
      FILES.charAt(flipped ? 8 - column : column),
      point(column, 0)[0],
      HEIGHT - 28
    )
  }

  ctx.font = PIECE_FONT
  for (const [index, piece] of position.squares.entries()) {
    if (!piece) continue
    const visual = flipped ? 89 - index : index
    const [x, y] = point(visual % 9, Math.floor(visual / 9))
    const color = piece === piece.toUpperCase() ? "#a5272e" : "#22303a"
    ctx.beginPath()
    ctx.arc(x, y, 41, 0, Math.PI * 2)
    ctx.fillStyle = "#fff5df"
    ctx.fill()
    ctx.strokeStyle = color
    ctx.lineWidth = 3.5
    ctx.stroke()
    ctx.fillStyle = color
    ctx.fillText(GLYPHS[piece], x, y + 4)
  }
}
