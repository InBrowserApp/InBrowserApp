import { expect, it } from "vitest"
import { game, restore } from "./score"

const nine = Array<number>(18).fill(0)
it("only adds frames once the required bonus rolls have been played", () => {
  expect(game([])).toMatchObject({
    total: 0,
    maximum: 300,
    next: { frame: 1, ball: 1, pins: 10 },
  })
  expect(game([10, 7])).toMatchObject({
    total: 0,
    maximum: 280,
    next: { pins: 3, frame: 2, ball: 2 },
  })
  expect(game([10, 7]).frames[0]?.pending).toBe(true)
  expect(
    game([10, 7, 2])
      .frames.slice(0, 2)
      .map((f) => f.total)
  ).toEqual([19, 28])
  expect(game([7, 3, 7, 2]).total).toBe(26)
  expect(game([10, 10, 10, 3, 4]).total).toBe(77)
})
it("scores perfect games, all misses and all spares", () => {
  expect(game(Array(12).fill(10))).toMatchObject({
    total: 300,
    maximum: 300,
    next: undefined,
  })
  expect(game(Array(20).fill(0)).total).toBe(0)
  expect(game(Array(21).fill(5)).total).toBe(150)
  expect(game(Array(20).fill(4)).total).toBe(80)
})
it.each([
  [[10, 10, 10], "X X X", 30],
  [[10, 7, 3], "X 7 /", 20],
  [[10, 0, 10], "X – /", 20],
  [[10, 10, 5], "X X 5", 25],
  [[7, 3, 10], "7 / X", 20],
  [[0, 10, 0], "– / –", 10],
  [[6, 2], "6 2", 8],
] as const)("handles the final rack after %j", (hits, marks, total) => {
  const result = game([...nine, ...hits])
  expect(result.next).toBeUndefined()
  expect(result.total).toBe(total)
  expect(result.frames[9]?.marks.join(" ")).toBe(marks)
})
it("allows only the remaining pins after a partial bonus roll", () => {
  expect(game([...nine, 10, 7])).toMatchObject({
    total: 0,
    maximum: 20,
    next: { pins: 3, ball: 3 },
  })
  expect(game([...nine, 10, 0]).next).toMatchObject({ pins: 10, fresh: false })
  expect(game([...nine, 10, 10]).next).toMatchObject({ pins: 10, fresh: true })
})
it("rejects damaged and impossible saved games", () => {
  for (const input of [
    null,
    "{",
    "{}",
    "[6,5]",
    "[-1]",
    "[2.5]",
    JSON.stringify(Array(22).fill(0)),
    JSON.stringify(Array(13).fill(10)),
  ])
    expect(restore(input)).toEqual([])
  expect(restore("[8,2,10,3]")).toEqual([8, 2, 10, 3])
})
