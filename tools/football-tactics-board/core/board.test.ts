import { expect, test } from "vitest"
import {
  BOARD_HEIGHT,
  BOARD_WIDTH,
  EMPTY,
  EXAMPLE,
  addArrow,
  boardPoint,
  clampPoint,
  hitArrow,
  isArrowMode,
  moveMarker,
  placeMarker,
  removeItem,
} from "./board"
import type { Arrow } from "./board"

const point = (x: number, y: number) => ({ x, y })

test("maps rendered pitch coordinates and preserves the physical bounds", () => {
  const bounds = {
    left: 12,
    top: 30,
    width: 2 * BOARD_WIDTH,
    height: 2 * BOARD_HEIGHT,
  }
  expect(boardPoint(point(20, 38), bounds)).toEqual(point(0, 0))
  expect(boardPoint(point(12, 30), bounds)).toEqual(point(-4, -4))
  expect(clampPoint(point(200, -9))).toEqual(point(105, 0))
  expect(clampPoint(point(-3, 90))).toEqual(point(0, 68))
  expect(isArrowMode("pass")).toBe(true)
  expect(isArrowMode("run")).toBe(true)
  expect(isArrowMode("ball")).toBe(false)
})

test("allocates jersey numbers by team and reuses a removed number", () => {
  const home = placeMarker(EMPTY, 1, "home", point(8, 4))
  const second = placeMarker(home, 2, "home", point(12, 10))
  const away = placeMarker(second, 3, "away", point(100, 12))
  expect(away.markers).toEqual([
    { id: 1, kind: "home", number: 1, point: point(8, 4) },
    { id: 2, kind: "home", number: 2, point: point(12, 10) },
    { id: 3, kind: "away", number: 1, point: point(100, 12) },
  ])
  expect(
    placeMarker(removeItem(away, 1), 4, "home", point(89, 62)).markers.at(-1)
  ).toMatchObject({ number: 1 })
  expect(EMPTY.markers).toEqual([])
})

test("positions the same ball and skips unchanged marker edits", () => {
  const first = placeMarker(EMPTY, 7, "ball", point(8, 4))
  expect(moveMarker(first, 7, point(8, 4))).toBe(first)
  expect(moveMarker(first, 9, point(22, 3))).toBe(first)
  const relocated = placeMarker(first, 8, "ball", point(102, 100))
  expect(relocated.markers).toEqual([
    { id: 7, kind: "ball", point: point(102, 68) },
  ])
  expect(first.markers[0]?.point).toEqual(point(8, 4))
  expect(removeItem(first, 99)).toBe(first)
})

test("clamps drawn objects, rejects tiny arrows, and chooses the nearest line", () => {
  const line: Arrow = {
    id: 2,
    kind: "run",
    from: point(-2, 10),
    to: point(104, 10),
  }
  expect(addArrow(EMPTY, { ...line, to: point(0.2, 10) })).toBe(EMPTY)
  const run = addArrow(EMPTY, line)
  const both = addArrow(run, { ...line, kind: "pass", id: 3 })
  expect(run.arrows[0]?.from).toEqual(point(0, 10))
  expect(hitArrow(both.arrows, point(52, 11), 2)?.id).toBe(3)
  expect(hitArrow(both.arrows, point(52, 20), 2)).toBeUndefined()
  expect(hitArrow(both.arrows, point(-1, 10), 2)?.id).toBe(3)
  expect(hitArrow(both.arrows, point(106, 10), 2)?.id).toBe(3)
  expect(removeItem(both, 3)).toEqual(run)
  const parallel = { ...line, id: 4, from: point(0, 12), to: point(104, 12) }
  expect(hitArrow([...run.arrows, parallel], point(50, 10), 3)?.id).toBe(2)
  expect(hitArrow([...run.arrows, parallel], point(50, 11), 3)?.id).toBe(4)
})

test("starts with 11 players per side, one ball, and two demonstration paths", () => {
  expect(EXAMPLE.markers.filter(({ kind }) => kind === "home")).toHaveLength(11)
  expect(EXAMPLE.markers.filter(({ kind }) => kind === "away")).toHaveLength(11)
  expect(EXAMPLE.markers.filter(({ kind }) => kind === "ball")).toHaveLength(1)
  expect(
    new Set([...EXAMPLE.markers, ...EXAMPLE.arrows].map(({ id }) => id)).size
  ).toBe(25)
})
