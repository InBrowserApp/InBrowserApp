import { expect, test } from "vitest"
import {
  COURT_ROWS,
  EMPTY_LINEUP,
  createRotations,
  nextRotation,
} from "./rotation"

test("moves each player clockwise through all six positions", () => {
  const rotations = createRotations({
    1: "A",
    2: "B",
    3: "C",
    4: "D",
    5: "E",
    6: "F",
  })
  expect(rotations).toEqual([
    { number: 1, players: ["A", "B", "C", "D", "E", "F"] },
    { number: 2, players: ["B", "C", "D", "E", "F", "A"] },
    { number: 3, players: ["C", "D", "E", "F", "A", "B"] },
    { number: 4, players: ["D", "E", "F", "A", "B", "C"] },
    { number: 5, players: ["E", "F", "A", "B", "C", "D"] },
    { number: 6, players: ["F", "A", "B", "C", "D", "E"] },
  ])
  expect(rotations.map(({ number }) => nextRotation(number))).toEqual([
    2, 3, 4, 5, 6, 1,
  ])
})

test("keeps the starting numbers attached to unnamed players as they move", () => {
  expect(createRotations({ ...EMPTY_LINEUP, 2: "  12  ", 3: " " })[1]).toEqual({
    number: 2,
    players: ["12", "#3", "#4", "#5", "#6", "#1"],
  })
  expect(COURT_ROWS.map(({ positions }) => positions)).toEqual([
    [4, 3, 2],
    [5, 6, 1],
  ])
})
