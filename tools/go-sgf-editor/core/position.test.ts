import { expect, test } from "vitest"
import { canPlay, getPosition } from "./position"
import { newRecord, readRecord } from "./record"

test("replays captures and rejects immediate ko recapture", () => {
  const game = readRecord(
    "(;SZ[5]AB[ab][ba][bc]AW[bb][ca][cc][db];B[cb];W[];B[])"
  )!
  const captured = getPosition(game, 1)
  expect(captured.board.get([1, 1])).toBe(0)
  expect(captured.board.get([2, 1])).toBe(1)
  expect(captured.turn).toBe(-1)
  expect(canPlay(captured, [1, 1])).toBe(false)
  expect(canPlay(getPosition(game, 3), [1, 1])).toBe(true)
})

test("rejects suicide and overwrite and permits play on a free point", () => {
  const game = readRecord("(;SZ[9]AW[ab][ba])")!
  const position = getPosition(game, 0)
  expect(canPlay(position, [0, 0])).toBe(false)
  expect(canPlay(position, [1, 0])).toBe(false)
  expect(canPlay(position, [2, 2])).toBe(true)
})

test("applies handicap and setup nodes without treating them as moves", () => {
  const game = readRecord("(;SZ[9]HA[2]AB[aa:ab];W[bb];AE[ab]PL[W];W[])")!
  expect(getPosition(newRecord(9), 0).turn).toBe(1)
  expect(getPosition(game, 0).turn).toBe(-1)
  const setup = getPosition(game, 2)
  expect(setup.board.get([0, 0])).toBe(1)
  expect(setup.board.get([0, 1])).toBe(0)
  expect(setup.board.get([1, 1])).toBe(-1)
  expect(setup.previousBoard).toBeUndefined()
  expect(setup.ply).toBe(1)
  expect(setup.turn).toBe(-1)
  expect(getPosition(game, 3).ply).toBe(2)
  expect(getPosition(game, 3).turn).toBe(1)
})
