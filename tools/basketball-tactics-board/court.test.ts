import { expect, test, vi } from "vitest"
import { boardSize } from "@workspace/ui/lib/tactics-board"
import { FULL_COURT, FULL_EXAMPLE, HALF_COURT, HALF_EXAMPLE } from "./court"

function canvas() {
  const context = {
    arc: vi.fn(),
    fillRect: vi.fn(),
    strokeRect: vi.fn(),
    transform: vi.fn(),
    bezierCurveTo: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    fill: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    scale: vi.fn(),
  }
  return { context, drawing: context as unknown as CanvasRenderingContext2D }
}

test("draws a single hoop, a lane, a three-point arc, and the half centre circle", () => {
  const { context, drawing } = canvas()
  HALF_COURT.drawField(drawing)
  expect(context.transform).not.toHaveBeenCalled()
  expect(context.arc).toHaveBeenCalledWith(7.5, 14, 1.8, Math.PI, 2 * Math.PI)
  expect(context.arc).toHaveBeenCalledWith(
    7.5,
    1.575,
    6.75,
    expect.any(Number),
    expect.any(Number),
    true
  )
  expect(context.arc).toHaveBeenCalledWith(7.5, 1.575, 0.225, 0, 2 * Math.PI)
  expect(context.strokeRect).toHaveBeenCalledWith(5.05, 0, 4.9, 5.8)
  expect(context.strokeRect).toHaveBeenCalledWith(0, 0, 15, 14)
  expect(boardSize(HALF_COURT)).toEqual({ width: 113, height: 106 })
})

test("mirrors two ends around the full court and draws the centre markings", () => {
  const { context, drawing } = canvas()
  FULL_COURT.drawField(drawing)
  expect(context.transform.mock.calls).toEqual([
    [0, 1, 1, 0, 0, 0],
    [0, 1, -1, 0, 28, 0],
  ])
  expect(
    context.arc.mock.calls.filter(([, , radius]) => radius === 6.75)
  ).toHaveLength(2)
  expect(context.arc).toHaveBeenCalledWith(14, 7.5, 1.8, 0, 2 * Math.PI)
  expect(context.strokeRect).toHaveBeenCalledWith(0, 0, 28, 15)
  expect(boardSize(FULL_COURT)).toEqual({ width: 113, height: 64.25 })
})

test("starts with five players per side and draws the basketball seams", () => {
  for (const example of [HALF_EXAMPLE, FULL_EXAMPLE]) {
    expect(example.markers.filter(({ kind }) => kind === "home")).toHaveLength(
      5
    )
    expect(example.markers.filter(({ kind }) => kind === "away")).toHaveLength(
      5
    )
    expect(example.markers.filter(({ kind }) => kind === "ball")).toHaveLength(
      1
    )
  }
  const { context, drawing } = canvas()
  FULL_COURT.drawBall(drawing, { x: 9, y: 8 }, 2)
  expect(context.arc).toHaveBeenCalledWith(9, 8, 2, 0, 2 * Math.PI)
  expect(context.bezierCurveTo).toHaveBeenCalledTimes(2)
})
