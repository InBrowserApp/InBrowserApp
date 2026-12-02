import { expect, test } from "vitest"
import {
  EMPTY,
  MIN_ARROW_LENGTH,
  placeMarker,
} from "@workspace/ui/lib/tactics-board"
import type { MarkerKind, Point } from "@workspace/ui/lib/tactics-board"
import { visibleArrowEnd } from "./render"

const radius = 2.4
const point = (x: number, y: number) => ({ x, y })
const markers = (kind: MarkerKind, center: Point) =>
  placeMarker(EMPTY, 1, kind, center, { width: 105, height: 68, padding: 4 })
    .markers

test("clears an off-center home marker along the path direction", () => {
  const center = point(30, 21.5)
  const to = point(30, 20)
  const tip = visibleArrowEnd(
    { kind: "run", from: point(12, 20), to },
    markers("home", center),
    radius
  )
  expect(tip.y).toBe(to.y)
  expect(tip.x).toBeLessThan(to.x)
  const distance = Math.hypot(tip.x - center.x, tip.y - center.y)
  expect(distance).toBeGreaterThan(radius)
  expect(distance).toBeLessThan(radius + 0.4)
})

test("clears an away marker corner where a round marker would miss", () => {
  const to = point(31.8, 21.8)
  const away = markers("away", point(30, 20))
  const tip = visibleArrowEnd(
    { kind: "pass", from: point(to.x, 5), to },
    away,
    radius
  )
  expect(tip.x).toBe(to.x)
  expect(tip.y).toBeCloseTo(17.25)
  const horizontal = visibleArrowEnd(
    { kind: "pass", from: point(5, to.y), to },
    away,
    radius
  )
  expect(horizontal.x).toBeCloseTo(27.25)
  expect(horizontal.y).toBe(to.y)
})

test("clips to the smaller ball silhouette", () => {
  const center = point(30, 20)
  const tip = visibleArrowEnd(
    { kind: "pass", from: point(10, 20), to: center },
    markers("ball", center),
    radius
  )
  expect(tip).toEqual(point(28.09, 20))
})

test.each(["home", "away", "ball"] as const)(
  "keeps a clear endpoint near a %s marker",
  (kind) => {
    const to = point(33, 20)
    expect(
      visibleArrowEnd(
        { kind: "run", from: point(10, 20), to },
        markers(kind, point(30, 20)),
        radius
      )
    ).toEqual(to)
  }
)

test("preserves minimum arrow length when a short path ends inside a marker", () => {
  const to = point(30, 20)
  const player = markers("home", to)
  const from = point(28, 20)
  expect(visibleArrowEnd({ kind: "run", from, to }, player, radius)).toEqual(
    point(from.x + MIN_ARROW_LENGTH, from.y)
  )
  expect(
    visibleArrowEnd({ kind: "run", from: to, to }, player, radius)
  ).toEqual(to)
})
